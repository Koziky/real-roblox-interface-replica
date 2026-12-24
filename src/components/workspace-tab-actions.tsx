import { useState, type Dispatch, type SetStateAction } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { changeScriptCode, closeUnpinned, duplicateScript, downloadScript, type ScriptTab } from "./workspace-model";
import type { TabAction } from "./workspace-menus";

type TabDialog = { kind: "rename" | "undock" | "interval"; id: string };
export function useTabActions({ tabs, setTabs, setSaved, selected, select, notify, execute }: {
  tabs: ScriptTab[]; setTabs: Dispatch<SetStateAction<ScriptTab[]>>; setSaved: Dispatch<SetStateAction<ScriptTab[]>>;
  selected: string; select: (id: string) => void; notify: (message: string) => void; execute: () => void;
}) {
  const [dialog, setDialog] = useState<TabDialog | null>(null);
  const [draft, setDraft] = useState("");
  const action = (id: string, name: TabAction) => {
    const tab = tabs.find((item) => item.id === id);
    if (!tab) return;
    const patch = (values: Partial<ScriptTab>) => setTabs((previous) => previous.map((item) => item.id === id ? { ...item, ...values } : item));
    if (name === "execute") execute();
    else if (name === "clear") { if (tab.readOnly) notify("This tab is read only. Turn off Read Only to edit it."); else setTabs((previous) => changeScriptCode(previous, id, "")); }
    else if (name === "save") { setSaved((previous) => [...previous.filter((item) => item.id !== id), { ...tab }]); notify("Saved to workspace for this session."); }
    else if (name.startsWith("download-")) downloadScript(tab, name.slice(9));
    else if (name === "duplicate") { const copy = duplicateScript(tab, `script-${crypto.randomUUID()}`); setTabs((previous) => [...previous, copy]); select(copy.id); }
    else if (name === "auto") { patch({ autoExecute: !tab.autoExecute }); notify(tab.autoExecute ? "Removed from Auto-Execute." : "Added to Auto-Execute. Roblox execution is unavailable in this demo."); }
    else if (name === "readonly") patch({ readOnly: !tab.readOnly });
    else if (name === "pin") patch({ pinned: !tab.pinned });
    else if (name.startsWith("style:")) patch({ style: name.slice(6) });
    else if (name.startsWith("group:")) patch({ group: name.slice(6) });
    else if (name === "close-all") { const remaining = closeUnpinned(tabs); setTabs(remaining); if (!remaining.some((item) => item.id === selected)) select("welcome"); notify("Closed unpinned tabs. Pinned tabs are kept."); }
    else if (name === "close") { setTabs((previous) => previous.filter((item) => item.id !== id)); if (selected === id) select("welcome"); }
    else if (name === "rename" || name === "interval" || name === "undock") { setDraft(name === "interval" ? "5" : tab.name); setDialog({ kind: name, id }); }
  };
  return { action, dialog, setDialog, draft, setDraft };
}

export function TabActionDialog({ controls, tabs, setTabs, notify }: {
  controls: ReturnType<typeof useTabActions>; tabs: ScriptTab[]; setTabs: Dispatch<SetStateAction<ScriptTab[]>>; notify: (message: string) => void;
}) {
  const { dialog, setDialog, draft, setDraft } = controls;
  const tab = tabs.find((item) => item.id === dialog?.id);
  const title = dialog?.kind === "rename" ? "Rename tab" : dialog?.kind === "interval" ? "Interval Execution" : "Undocked editor";
  return <Dialog open={!!dialog} onOpenChange={(open) => { if (!open) setDialog(null); }}><DialogContent className={`real-dialog ${dialog?.kind === "undock" ? "undocked-dialog" : ""}`}>
    <DialogTitle>{title}</DialogTitle><DialogDescription>{dialog?.kind === "undock" ? "Edit the same script in a detached workspace panel." : dialog?.kind === "interval" ? "Preview the interval control. This web demo cannot execute scripts in Roblox." : "Choose a name for this script tab."}</DialogDescription>
    {dialog?.kind === "undock" ? <textarea aria-label="Undocked script editor" className="undocked-editor" readOnly={!!tab?.readOnly} value={tab?.code ?? ""} onChange={(event) => { if (tab) setTabs((previous) => changeScriptCode(previous, tab.id, event.target.value)); }} />
      : <form onSubmit={(event) => {
        event.preventDefault();
        if (dialog?.kind === "rename" && draft.trim() && tab) setTabs((previous) => previous.map((item) => item.id === tab.id ? { ...item, name: draft.trim() } : item));
        if (dialog?.kind === "interval") notify(`Interval preview: ${Number(draft) || 5} seconds. No execution was started.`);
        setDialog(null);
      }}><label className="action-field">{dialog?.kind === "interval" ? "Interval (seconds)" : "Tab name"}<input autoFocus type={dialog?.kind === "interval" ? "number" : "text"} min={1} max={3600} required value={draft} onChange={(event) => setDraft(event.target.value)} /></label><button type="submit" className="dialog-done">{dialog?.kind === "interval" ? "Preview interval" : "Rename"}</button></form>}
    {dialog?.kind === "undock" && <button className="dialog-done" onClick={() => setDialog(null)}>Dock back</button>}
  </DialogContent></Dialog>;
}