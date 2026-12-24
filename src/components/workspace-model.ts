export type ScriptTab = { id: string; name: string; code: string; readOnly?: boolean; pinned?: boolean; autoExecute?: boolean; style?: string; group?: string };
export const initialFolders = { cloud: false, auto: false };
export type WorkspacePreferences = {
  theme: string; grid: boolean; font: string; colorful: boolean; mac: boolean; version: boolean; logo: boolean;
  wrap: boolean; statusBar: boolean; compact: boolean; timestamps: boolean; outputWrap: boolean; toolbar: boolean;
};
export const defaultPreferences: WorkspacePreferences = {
  theme: "Dark", grid: false, font: "Segoe UI", colorful: false, mac: false, version: false, logo: true,
  wrap: false, statusBar: true, compact: false, timestamps: false, outputWrap: true, toolbar: true,
};
export function changeScriptCode(tabs: ScriptTab[], id: string, code: string) {
  return tabs.map((tab) => tab.id === id && !tab.readOnly ? { ...tab, code } : tab);
}
export function duplicateScript(tab: ScriptTab, id: string): ScriptTab {
  return { ...tab, id, name: `${tab.name} (copy)`, pinned: false };
}
export function closeUnpinned(tabs: ScriptTab[]) { return tabs.filter((tab) => tab.pinned); }
export function formatScript(code: string) {
  return code.split("\n").map((line) => line.trimEnd().replace(/^\t+/, (tabs) => "    ".repeat(tabs.length))).join("\n");
}
export function downloadScript(tab: ScriptTab, extension = "luau") {
  const url = URL.createObjectURL(new Blob([tab.code], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url; link.download = `${tab.name.replace(/\.(lua|luau|txt)$/, "")}.${extension}`;
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}