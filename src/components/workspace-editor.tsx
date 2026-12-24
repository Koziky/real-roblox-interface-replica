import { useRef, useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { EditorContext, editorCommands } from "./workspace-menus";
import { formatScript, type ScriptTab, type WorkspacePreferences } from "./workspace-model";

export function WorkspaceEditor({ tab, lineNumbers, fontSize, preferences, update, notify }: {
  tab: ScriptTab; lineNumbers: boolean; fontSize: number; preferences: WorkspacePreferences; update: (code: string) => void; notify: (message: string) => void;
}) {
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const [tool, setTool] = useState("");
  const [symbol, setSymbol] = useState("");
  const [replacement, setReplacement] = useState("");
  const [cursor, setCursor] = useState({ line: 1, column: 1 });
  const focusAt = (start: number, end = start) => requestAnimationFrame(() => { editorRef.current?.focus(); editorRef.current?.setSelectionRange(start, end); });
  const copy = async (cut = false) => {
    const editor = editorRef.current;
    if (!editor) return;
    const { selectionStart: start, selectionEnd: end } = editor;
    try { await navigator.clipboard.writeText(start === end ? tab.code : tab.code.slice(start, end));
      if (cut && !tab.readOnly) { update(start === end ? "" : tab.code.slice(0, start) + tab.code.slice(end)); focusAt(start); }
    } catch { notify("Clipboard access is unavailable. Use your keyboard to copy or cut."); }
  };
  const command = (name: string) => {
    if (name === "Copy" || name === "Cut") { copy(name === "Cut").catch(() => notify("Could not access the clipboard.")); return; }
    if (name === "Paste") {
      if (tab.readOnly) { notify("This script is read only."); return; }
      const start = editorRef.current?.selectionStart ?? 0; const end = editorRef.current?.selectionEnd ?? start;
      navigator.clipboard.readText().then((text) => { update(tab.code.slice(0, start) + text + tab.code.slice(end)); focusAt(start + text.length); }).catch(() => notify("Use Ctrl+V in the editor to paste.")); return;
    }
    if (name === "Format Document") { if (tab.readOnly) notify("This script is read only."); else { update(formatScript(tab.code)); notify("Normalized indentation and removed trailing spaces."); } return; }
    const editor = editorRef.current;
    const position = editor?.selectionStart ?? 0;
    const selected = editor ? tab.code.slice(editor.selectionStart, editor.selectionEnd) : "";
    const before = tab.code.slice(0, position).match(/[\w]+$/)?.[0] ?? "";
    const after = tab.code.slice(position).match(/^[\w]+/)?.[0] ?? "";
    setSymbol(selected || before + after); setReplacement(""); setTool(name);
  };
  const symbols = [...tab.code.matchAll(/(?:local\s+(?:function\s+)?|function\s+)([A-Za-z_]\w*)/g)].flatMap((match) => match[1] ? [{ name: match[1], index: (match.index ?? 0) + match[0].lastIndexOf(match[1]) }] : []);
  const occurrences = symbol ? [...tab.code.matchAll(/[A-Za-z_]\w*/g)].filter((match) => match[0] === symbol).map((match) => ({ name: match[0], index: match.index ?? 0 })) : [];
  const results = /Reference|Occurrences|Rename/.test(tool) ? occurrences : symbols.filter((item) => !symbol || item.name.toLowerCase().includes(symbol.toLowerCase()));
  return <><EditorContext command={command}><section className={`code-editor view-enter ${preferences.wrap ? "editor-wrap" : ""}`}>
    <div className="editor-content">{lineNumbers && <div className="line-numbers" style={{ fontSize }}>{tab.code.split("\n").map((_, i) => <span key={i}>{i + 1}</span>)}</div>}
      <textarea ref={editorRef} style={{ fontSize }} aria-label="Script editor" placeholder="-- Write your Luau script here" spellCheck={false} readOnly={!!tab.readOnly} wrap={preferences.wrap ? "soft" : "off"} value={tab.code} onChange={(event) => update(event.target.value)}
        onSelect={(event) => { const before = tab.code.slice(0, event.currentTarget.selectionStart); setCursor({ line: before.split("\n").length, column: (before.split("\n").at(-1)?.length ?? 0) + 1 }); }}
        onKeyDown={(event) => {
          const shortcut = event.key === "F1" ? "Command Palette" : event.key === "F2" ? event.ctrlKey ? "Change All Occurrences" : "Rename Symbol" : event.key === "F12" ? event.shiftKey ? "Go to References" : event.ctrlKey ? "Go to Definition" : "" : event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "o" ? "Go to Symbol..." : event.shiftKey && event.altKey && event.key.toLowerCase() === "f" ? "Format Document" : "";
          if (shortcut) { event.preventDefault(); command(shortcut); }
          if (event.key === "Tab" && !tab.readOnly) { event.preventDefault(); const start = event.currentTarget.selectionStart; const end = event.currentTarget.selectionEnd; update(tab.code.slice(0, start) + "    " + tab.code.slice(end)); focusAt(start + 4); }
        }} />
    </div>{preferences.statusBar && <div className="editor-status"><span className="editor-tab-name">{tab.name}{tab.readOnly ? " · Read Only" : ""}{tab.group && tab.group !== "None" ? ` · ${tab.group}` : ""}</span><span>Ln {cursor.line}, Col {cursor.column}</span><span>Spaces: 4</span><span>UTF-8</span><span>Luau</span></div>}
  </section></EditorContext>
  <Dialog open={!!tool} onOpenChange={(open) => { if (!open) setTool(""); }}><DialogContent className="real-dialog"><DialogTitle>{tool}</DialogTitle><DialogDescription>{tool === "Command Palette" ? "Search editor commands." : "Local document tools only. External Luau language services are not connected."}</DialogDescription>
    <input className="tool-search" aria-label={tool === "Command Palette" ? "Search commands" : "Find symbol"} placeholder={tool === "Command Palette" ? "Type a command..." : "Symbol name..."} value={symbol} onChange={(event) => setSymbol(event.target.value)} />
    {tool === "Command Palette" ? <div className="tool-results">{editorCommands.filter((item) => item.name !== "Command Palette" && item.name.toLowerCase().includes(symbol.toLowerCase())).map((item) => <button key={item.name} onClick={() => { setTool(""); command(item.name); }}>{item.name}<span>{item.shortcut}</span></button>)}</div> : <>
      {(/Rename|Occurrences/.test(tool)) && <form onSubmit={(event) => { event.preventDefault(); if (!tab.readOnly && /^[A-Za-z_]\w*$/.test(replacement) && symbol) { update(tab.code.replace(/[A-Za-z_]\w*/g, (word) => word === symbol ? replacement : word)); setTool(""); } }}><label className="action-field">Replace with<input aria-label="New symbol name" value={replacement} onChange={(event) => setReplacement(event.target.value)} pattern="[A-Za-z_][A-Za-z_0-9]*" required /></label><button disabled={!!tab.readOnly || !symbol} className="dialog-done" type="submit">Replace all occurrences</button></form>}
      <div className="tool-results">{results.length ? results.map((item) => <button key={`${item.index}-${item.name}`} onClick={() => { setTool(""); focusAt(item.index, item.index + item.name.length); }}><span>{item.name}</span><span>Line {tab.code.slice(0, item.index).split("\n").length}</span></button>) : <p>No matching symbols in this document.</p>}</div>
    </>}
  </DialogContent></Dialog></>;
}