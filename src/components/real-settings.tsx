import { useState, type ReactNode } from "react";
import { ChevronLeft, Code2, Compass, Grid2X2, Hammer, Keyboard, Monitor, MonitorCog, Palette, Power, RotateCcw, Search, Share2, SlidersHorizontal, Terminal, Trash2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { AlertDialog, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";
import { IconButton } from "./workspace-controls";

const categories = [
  { name: "Appearance", icon: Palette }, { name: "Client", icon: MonitorCog },
  { name: "Window", icon: Monitor }, { name: "Editor", icon: Code2 },
  { name: "Terminal", icon: Terminal }, { name: "Behavior", icon: SlidersHorizontal },
  { name: "Keybinds", icon: Keyboard }, { name: "Connections", icon: Share2 },
];
export const notificationPositions = ["Top Left", "Top Right", "Bottom Left", "Bottom Right"];

function SettingRow({ icon, title, description, children }: { icon: ReactNode; title: string; description: string; children: ReactNode }) {
  return <div className="real-setting-row"><span className="setting-symbol">{icon}</span><div className="setting-copy"><strong>{title}</strong><p>{description}</p></div><div className="setting-control">{children}</div></div>;
}

export function RealSettings({ category, onCategory, onClose, motion, setMotion, lineNumbers, setLineNumbers, fontSize, setFontSize, position, setPosition, notify }: {
  category: string; onCategory: (category: string) => void; onClose: () => void;
  motion: boolean; setMotion: (value: boolean) => void; lineNumbers: boolean; setLineNumbers: (value: boolean) => void;
  fontSize: number; setFontSize: (value: number) => void; position: string; setPosition: (value: string) => void; notify: (message: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [resetOpen, setResetOpen] = useState(false);
  const query = search.trim().toLowerCase();
  const matches = (text: string) => !query || text.toLowerCase().includes(query);
  const reset = () => {
    setMotion(true); setLineNumbers(true); setFontSize(14); setPosition("Bottom Right");
    notify("Interface settings reset. Your scripts are unchanged.");
  };
  return <div className="real-settings-layout">
    <aside className="real-settings-sidebar">
      <div className="settings-heading"><h1>Settings</h1><IconButton label="Back to workspace" onClick={onClose}><ChevronLeft /></IconButton></div>
      <label className="settings-search"><Search size={14}/><input aria-label="Search settings" placeholder="Search..." value={search} onChange={(event) => setSearch(event.target.value)} /></label>
      <nav aria-label="Settings sections">{categories.map(({ name, icon: Icon }) => <button key={name} aria-current={category === name ? "page" : undefined} className={category === name ? "selected" : ""} onClick={() => { setSearch(""); onCategory(name); }}><Icon size={15}/><span>{name}</span></button>)}</nav>
    </aside>
    <section className="real-settings-content" aria-label={`${category} settings`}>
      <div className="settings-section-enter" key={category}>
      {category === "Behavior" ? <>
        {matches("Notification Position toast notifications") && <div className="settings-card notification-card">
          <SettingRow icon={<Grid2X2 size={17}/>} title="Notification Position" description="Choose where toast notifications appear on screen"><span /></SettingRow>
          <div className="notification-positions" role="group" aria-label="Notification Position">{notificationPositions.map((name) => <button key={name} aria-pressed={position === name} className={position === name ? "selected" : ""} onClick={() => { setPosition(name); notify(`Notifications appear at ${name.toLowerCase()}.`); }}><span className="position-preview"><span className={`position-dot ${name.toLowerCase().replace(" ", "-")}`}/></span><span>{name}</span></button>)}</div>
        </div>}
        {matches("Help Welcome Tour Replay") && <><h2 className="settings-group-label">HELP</h2><div className="settings-card"><SettingRow icon={<Compass size={17}/>} title="Welcome Tour" description="Replay the first-run guided tour of Real"><button className="settings-action" onClick={() => notify("Open a script tab to write, use the explorer to organize, and find preferences in Settings.")}>Replay</button></SettingRow></div></>}
        {matches("Data cache Uninstall Repair Reset Clear") && <><h2 className="settings-group-label">Data &amp; cache</h2><div className="settings-card">
          <SettingRow icon={<Power size={17}/>} title="Uninstall Real Files on Close" description="Delete the app files on exit so the next launch re-downloads them"><Switch className="real-settings-switch" aria-label="Uninstall Real Files on Close" disabled checked={false}/></SettingRow>
          <SettingRow icon={<Hammer size={17}/>} title="Repair Real" description="Runs Update.exe in repair mode to restore Real."><button className="settings-action" onClick={() => notify("Repair is a desktop-only action. This web demo cannot run Update.exe.")}>Repair</button></SettingRow>
          <SettingRow icon={<RotateCcw size={17}/>} title="Reset & Clear Data" description="Resets all settings to defaults and clears App cache."><button className="settings-action" onClick={() => setResetOpen(true)}>Reset</button></SettingRow>
          <SettingRow icon={<Trash2 size={17}/>} title="Clear Cache" description="Clears temporary files from %TEMP% ↗"><button className="settings-action" onClick={() => notify("This web demo has no desktop cache and cannot access %TEMP%.")}>Clear Cache</button></SettingRow>
        </div></>}
        <p className="settings-demo-note">Interface demo · Desktop file actions are unavailable. Preferences apply to this session only.</p>
      </> : <>
        <div className="settings-page-heading"><h2>{category}</h2><p>{category === "Appearance" || category === "Editor" ? "Workspace preferences · adapted for this web demo" : "Interface preview · awaiting a reference for this section"}</p></div>
        {category === "Appearance" && matches("Interface animations smooth transitions") && <div className="settings-card"><SettingRow icon={<Palette size={17}/>} title="Interface animations" description="Smooth transitions and interaction effects"><Switch className="real-settings-switch" aria-label="Interface animations" checked={motion} onCheckedChange={setMotion}/></SettingRow></div>}
        {category === "Editor" && <div className="settings-card">
          {matches("Line numbers") && <SettingRow icon={<Code2 size={17}/>} title="Line numbers" description="Show line numbers in the script editor"><Switch className="real-settings-switch" aria-label="Line numbers" checked={lineNumbers} onCheckedChange={setLineNumbers}/></SettingRow>}
          {matches("Editor font size") && <SettingRow icon={<SlidersHorizontal size={17}/>} title="Editor font size" description="Adjust the size of your script text"><div className="settings-font-control"><span>{fontSize}px</span><Slider aria-label="Editor font size" min={10} max={24} step={1} value={[fontSize]} onValueChange={(values) => { const value = values[0]; if (value !== undefined) setFontSize(value); }}/></div></SettingRow>}
        </div>}
        {category !== "Appearance" && category !== "Editor" && <div className="settings-card settings-unavailable"><span className="setting-symbol"><MonitorCog size={22}/></span><strong>{category} settings</strong><p>{category === "Keybinds" ? "Use Tab to move between controls, Enter to activate, and Escape to close dialogs." : "The original desktop options are not connected in this interface-only web demo."}</p></div>}
        <p className="settings-demo-note">Preferences apply to this session only.</p>
      </>}
      {query && <p className="settings-search-note">Filtering {category.toLowerCase()} settings for “{search}”.</p>}
      </div>
    </section>
    <AlertDialog open={resetOpen} onOpenChange={setResetOpen}><AlertDialogContent className="real-dialog"><AlertDialogTitle>Reset interface settings?</AlertDialogTitle><AlertDialogDescription>This resets animations, line numbers, editor font size, and notification position. It does not delete scripts or access desktop files.</AlertDialogDescription><AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={reset}>Reset settings</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
  </div>;
}
