import type { ReactNode } from "react";
import { Play, RotateCw, Eraser, Save, Copy, ExternalLink, Lock, Pin, Paintbrush, Layers, Pencil, X, FilePlus2, FolderOpen, Settings, PanelLeft, PanelBottom } from "lucide-react";
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuSub, ContextMenuSubTrigger, ContextMenuSubContent, ContextMenuCheckboxItem, ContextMenuShortcut } from "@/components/ui/context-menu";
import type { ScriptTab } from "./workspace-model";

export type TabAction = "execute" | "interval" | "clear" | "save" | "download-luau" | "download-lua" | "download-txt" | "duplicate" | "undock" | "auto" | "readonly" | "pin" | "rename" | "close-all" | "close" | `style:${string}` | `group:${string}`;
const menuIcons = { execute: Play, interval: RotateCw, clear: Eraser, duplicate: Copy, undock: ExternalLink, rename: Pencil, "close-all": X, close: X };
export function TabContext({ tab, action, children }: { tab: ScriptTab; action: (action: TabAction) => void; children: ReactNode }) {
  const item = (name: keyof typeof menuIcons, label: string) => {
    const Icon = menuIcons[name];
    return <ContextMenuItem className={name === "close" ? "menu-danger" : ""} onSelect={() => action(name)}><Icon />{label}</ContextMenuItem>;
  };
  return <ContextMenu><ContextMenuTrigger asChild>{children}</ContextMenuTrigger><ContextMenuContent className="real-context tab-context">
    {item("execute", "Execute")}{item("interval", "Interval Execution")}{item("clear", "Clear")}
    <ContextMenuSub><ContextMenuSubTrigger><Save />Save</ContextMenuSubTrigger><ContextMenuSubContent className="real-context"><ContextMenuItem onSelect={() => action("save")}>Save to workspace</ContextMenuItem>{["luau", "lua", "txt"].map((ext) => <ContextMenuItem key={ext} onSelect={() => action(ext === "lua" ? "download-lua" : ext === "txt" ? "download-txt" : "download-luau")}>Save as .{ext}</ContextMenuItem>)}</ContextMenuSubContent></ContextMenuSub>
    {item("duplicate", "Duplicate")}{item("undock", "Undock")}
    <ContextMenuCheckboxItem checked={!!tab.autoExecute} onSelect={() => action("auto")}><RotateCw />Set Auto-Execute</ContextMenuCheckboxItem>
    <ContextMenuCheckboxItem checked={!!tab.readOnly} onSelect={() => action("readonly")}><Lock />Read Only</ContextMenuCheckboxItem>
    <ContextMenuCheckboxItem checked={!!tab.pinned} onSelect={() => action("pin")}><Pin />Pin</ContextMenuCheckboxItem>
    <ContextMenuSub><ContextMenuSubTrigger><Paintbrush />Tab Style</ContextMenuSubTrigger><ContextMenuSubContent className="real-context">{["Default", "Blue", "Purple", "Green", "Red", "Yellow"].map((style) => <ContextMenuCheckboxItem key={style} checked={(tab.style ?? "Default") === style} onSelect={() => action(`style:${style}`)}>{style}</ContextMenuCheckboxItem>)}</ContextMenuSubContent></ContextMenuSub>
    <ContextMenuSub><ContextMenuSubTrigger><Layers />Add to Group</ContextMenuSubTrigger><ContextMenuSubContent className="real-context">{["None", "Workspace", "Utilities", "Testing"].map((group) => <ContextMenuCheckboxItem key={group} checked={(tab.group ?? "None") === group} onSelect={() => action(`group:${group}`)}>{group}</ContextMenuCheckboxItem>)}</ContextMenuSubContent></ContextMenuSub>
    <ContextMenuSeparator />{item("rename", "Rename")}<ContextMenuSeparator />{item("close-all", "Close all Tabs")}{item("close", "Close")}
  </ContextMenuContent></ContextMenu>;
}

export const editorCommands = [
  { name: "Go to Definition", shortcut: "Ctrl+F12" }, { name: "Go to References", shortcut: "Shift+F12" }, { name: "Go to Symbol...", shortcut: "Ctrl+Shift+O" },
  { name: "Rename Symbol", shortcut: "F2" }, { name: "Change All Occurrences", shortcut: "Ctrl+F2" }, { name: "Format Document", shortcut: "Shift+Alt+F" },
  { name: "Cut", shortcut: "" }, { name: "Copy", shortcut: "" }, { name: "Paste", shortcut: "" }, { name: "Command Palette", shortcut: "F1" },
];
export function EditorContext({ children, command }: { children: ReactNode; command: (name: string) => void }) {
  return <ContextMenu><ContextMenuTrigger asChild>{children}</ContextMenuTrigger><ContextMenuContent className="real-context editor-context">
    {editorCommands.map((item, index) => <div key={item.name}>
      {index === 3 && <><ContextMenuSub><ContextMenuSubTrigger>Peek</ContextMenuSubTrigger><ContextMenuSubContent className="real-context">{["Peek Definition", "Peek References"].map((name) => <ContextMenuItem key={name} onSelect={() => command(name)}>{name}</ContextMenuItem>)}</ContextMenuSubContent></ContextMenuSub><ContextMenuSeparator /></>}
      {(index === 6 || index === 9) && <ContextMenuSeparator />}
      <ContextMenuItem onSelect={() => command(item.name)}>{item.name}<ContextMenuShortcut>{item.shortcut}</ContextMenuShortcut></ContextMenuItem>
    </div>)}
  </ContextMenuContent></ContextMenu>;
}

export function SurfaceContext({ children, kind, action }: { children: ReactNode; kind: "explorer" | "output" | "workspace"; action: (name: string) => void }) {
  const items = kind === "explorer" ? [{ name: "New Script", icon: FilePlus2 }, { name: "Open Script", icon: FolderOpen }, { name: "Collapse folders", icon: PanelLeft }, { name: "Expand folders", icon: PanelLeft }, { name: "Settings", icon: Settings }]
    : kind === "output" ? [{ name: "Copy output", icon: Copy }, { name: "Clear output", icon: Eraser }, { name: "Toggle terminal", icon: PanelBottom }, { name: "Terminal settings", icon: Settings }]
    : [{ name: "New Script", icon: FilePlus2 }, { name: "Toggle explorer", icon: PanelLeft }, { name: "Toggle terminal", icon: PanelBottom }, { name: "Settings", icon: Settings }];
  return <ContextMenu><ContextMenuTrigger asChild>{children}</ContextMenuTrigger><ContextMenuContent className="real-context">{items.map(({ name, icon: Icon }) => <ContextMenuItem key={name} onSelect={() => action(name)}><Icon />{name}</ContextMenuItem>)}</ContextMenuContent></ContextMenu>;
}