import { useEffect, useRef, useState } from "react";
import { getRouteApi } from "@tanstack/react-router";
import {
  ArrowUpCircle,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleSlash,
  Cloud,
  Copy,
  Eraser,
  ExternalLink,
  File,
  FilePlus2,
  FolderOpen,
  Globe,
  Home,
  MessageCircle,
  Minus,
  PanelBottom,
  PanelLeft,
  Play,
  Plus,
  RotateCw,
  Save,
  Search,
  Settings,
  Square,
  Terminal,
  X,
  Plug,
  Clipboard,
  Bookmark,
  SlidersHorizontal,
} from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RealMark, IconButton, RobloxMark, WorkspaceDialog } from "./workspace-controls";
import { RealSettings } from "./real-settings";

const route = getRouteApi("/");
type ScriptTab = { id: string; name: string; code: string };
const starterTabs: ScriptTab[] = [1, 2, 3].map((n) => ({
  id: `script-${n}`,
  name: `Tab #${n}`,
  code: "",
}));

export function RealWorkspace() {
  const { tab: selected = "welcome" } = route.useSearch();
  const navigate = route.useNavigate();
  const [tabs, setTabs] = useState(starterTabs);
  const [sidebar, setSidebar] = useState(true);
  const [bottom, setBottom] = useState(true);
  const [panel, setPanel] = useState("Terminal");
  const [fileSearch, setFileSearch] = useState("");
  const [outputSearch, setOutputSearch] = useState("");
  const [output, setOutput] = useState<string[]>([]);
  const [saved, setSaved] = useState<ScriptTab[]>([]);
  const [cloudOpen, setCloudOpen] = useState(true);
  const [autoOpen, setAutoOpen] = useState(true);
  const [modal, setModal] = useState<string | null>(null);
  const [toast, setToast] = useState("");
  const [motion, setMotion] = useState(true);
  const [lineNumbers, setLineNumbers] = useState(true);
  const [hydrated, setHydrated] = useState(false);
  const [hubSearch, setHubSearch] = useState("");
  const [fontSize, setFontSize] = useState(14);
  const inputRef = useRef<HTMLInputElement>(null);
  const [notificationPosition, setNotificationPosition] = useState("Bottom Right");
  const isSettings = selected.startsWith("settings:");
  const active = tabs.find((t) => t.id === selected);
  const isWelcome = !active && selected !== "hub";
  const notify = (message: string) => setToast(message);
  useEffect(() => {
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3200);
    return () => clearTimeout(timer);
  }, [toast]);
  const select = (id: string) => {
    navigate({ to: ".", search: { tab: id } }).catch(() => notify("Could not switch tabs."));
  };
  const newTab = (code = "", name?: string) => {
    const id = `script-${Date.now()}`;
    setTabs((previous) => [...previous, { id, name: name ?? `Tab #${tabs.length + 1}`, code }]);
    select(id);
  };
  const closeTab = (id: string) => {
    setTabs((previous) => previous.filter((t) => t.id !== id));
    if (selected === id) select("welcome");
  };
  const updateCode = (code: string) => setTabs((previous) => previous.map((t) => (t.id === selected ? { ...t, code } : t)));
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      notify("Copied to clipboard");
    } catch {
      notify("Clipboard access is unavailable in this browser.");
    }
  };
  const paste = async () => {
    try {
      updateCode(await navigator.clipboard.readText());
    } catch {
      notify("Use Ctrl+V in the editor to paste.");
    }
  };
  const save = () => {
    if (!active) return;
    setSaved((previous) => [...previous.filter((t) => t.id !== active.id), { ...active }]);
    notify("Saved for this session");
  };

  return (
    <main className={`real-app ${motion ? "" : "no-motion"} ${sidebar ? "" : "sidebar-hidden"}`}>
      <header className="titlebar">
        <Popover>
          <PopoverTrigger asChild>
            <button className="brand">
              <RealMark />
              <strong>Real</strong>
              <ChevronDown size={13} />
            </button>
          </PopoverTrigger>
          <PopoverContent align="start" className="real-menu">
            <button onClick={() => select("welcome")}>
              <Home />
              Welcome
            </button>
            <button onClick={() => select("hub")}>
              <Globe />
              Script Hub
            </button>
            <button onClick={() => select("settings:Behavior")}>
              <Settings />
              Settings
            </button>
            <div className="menu-foot">Real · Interface demo</div>
          </PopoverContent>
        </Popover>
        <div className="history-controls">
          <IconButton label="Go to welcome" onClick={() => select("welcome")}>
            <ChevronLeft />
          </IconButton>
          <IconButton label="Go to editor" onClick={() => select(tabs[0]?.id ?? "welcome")}>
            <ChevronRight />
          </IconButton>
        </div>
        <div className="window-actions">
          <Popover>
            <PopoverTrigger asChild>
              <button className="profile">
                <span className="avatar">K</span>
                <span>Koziky</span>
              </button>
            </PopoverTrigger>
            <PopoverContent className="real-menu" align="end">
              <strong>Koziky</strong>
              <p>Local demo profile</p>
              <div className="menu-foot">No account connection required</div>
            </PopoverContent>
          </Popover>
          <IconButton label="Toggle explorer" onClick={() => setSidebar((v) => !v)}>
            <PanelLeft />
          </IconButton>
          <IconButton label="Toggle terminal" onClick={() => setBottom((v) => !v)}>
            <PanelBottom />
          </IconButton>
          <IconButton label="Minimize workspace" onClick={() => setBottom(false)}>
            <Minus />
          </IconButton>
          <IconButton
            label="Expand workspace"
            onClick={() => {
              setBottom((v) => !v);
              setSidebar((v) => !v);
            }}
          >
            <Square />
          </IconButton>
          <IconButton label="Close current tab" onClick={() => (active ? closeTab(active.id) : notify("You are on the welcome screen."))}>
            <X />
          </IconButton>
        </div>
      </header>
      {isSettings ? <RealSettings category={selected.slice(9)} onCategory={(category) => select(`settings:${category}`)} onClose={() => select("welcome")} motion={motion} setMotion={setMotion} lineNumbers={lineNumbers} setLineNumbers={setLineNumbers} fontSize={fontSize} setFontSize={setFontSize} position={notificationPosition} setPosition={setNotificationPosition} notify={notify} /> : <div className="app-body">
        <aside className="explorer">
          <div className="explorer-inner">
            <div className="explorer-heading">
              <h2>Explorer</h2>
              <IconButton label="New script" onClick={() => newTab()}>
                <Plus />
              </IconButton>
              <IconButton label="Explorer settings" onClick={() => select("settings:Behavior")}>
                <Settings />
              </IconButton>
            </div>
            <label className="search-field">
              <Search />
              <input aria-label="Search files" placeholder="Search files..." value={fileSearch} onChange={(e) => setFileSearch(e.target.value)} />
            </label>
            <button className="folder-heading" onClick={() => setCloudOpen((v) => !v)} aria-expanded={cloudOpen}>
              <ChevronDown className={cloudOpen ? "" : "rotated"} />
              <Cloud />
              <strong>Cloud Scripts</strong>
              {saved.length > 0 && <span className="count">{saved.length}</span>}
            </button>
            <div className={`folder-content ${cloudOpen ? "expanded" : ""}`}>
              <div>
                {saved.length ? (
                  saved
                    .filter((t) => t.name.toLowerCase().includes(fileSearch.toLowerCase()))
                    .map((t) => (
                      <button
                        className="saved-file"
                        key={t.id}
                        onClick={() => {
                          if (!tabs.some((a) => a.id === t.id)) setTabs((p) => [...p, t]);
                          select(t.id);
                        }}
                      >
                        <File size={13} />
                        {t.name}
                      </button>
                    ))
                ) : (
                  <p>No scripts yet</p>
                )}
              </div>
            </div>
            <button className="folder-heading" onClick={() => setAutoOpen((v) => !v)} aria-expanded={autoOpen}>
              <ChevronDown className={autoOpen ? "" : "rotated"} />
              <RotateCw />
              <strong>Auto-Execute</strong>
            </button>
            <div className={`folder-content ${autoOpen ? "expanded" : ""}`}>
              <div>
                <p>No scripts yet</p>
              </div>
            </div>
            <div className="explorer-footer">
              <span className="status-dot" />
              Interface demo
            </div>
          </div>
        </aside>
        <section className="main-column">
          <div className="tabbar">
            <IconButton label="Show welcome" onClick={() => select("welcome")}>
              <ChevronDown />
            </IconButton>
            <div className="tabs" role="tablist" aria-label="Workspace tabs">
              <button role="tab" aria-selected={isWelcome} onClick={() => select("welcome")} className={`workspace-tab welcome-tab ${isWelcome ? "active" : ""}`}>
                <RealMark small />
                <span>Welcome</span>
                <span className="tab-close">
                  <X size={12} />
                </span>
              </button>
              {tabs.map((t) => (
                <div className={`tab-wrap ${selected === t.id ? "active" : ""}`} key={t.id}>
                  <button role="tab" aria-selected={selected === t.id} onClick={() => select(t.id)} className="workspace-tab">
                    <File size={12} />
                    <span>{t.name}</span>
                  </button>
                  <IconButton className="close-tab" label={`Close ${t.name}`} onClick={() => closeTab(t.id)}>
                    <X />
                  </IconButton>
                </div>
              ))}
              {selected === "hub" && (
                <div className="tab-wrap active">
                  <button role="tab" aria-selected className="workspace-tab" onClick={() => select("hub")}>
                    <Globe size={13} />Script Hub
                  </button>
                  <IconButton label="Close script hub" onClick={() => select("welcome")}>
                    <X />
                  </IconButton>
                </div>
              )}
              <IconButton label="Add tab" onClick={() => newTab()}>
                <Plus />
              </IconButton>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <button className="split-button" aria-label="Workspace layout">
                  <PanelLeft size={14} />
                  <ChevronDown size={10} />
                </button>
              </PopoverTrigger>
              <PopoverContent className="real-menu" align="end">
                <button onClick={() => setSidebar((v) => !v)}>
                  <PanelLeft />
                  Toggle explorer
                </button>
                <button onClick={() => setBottom((v) => !v)}>
                  <PanelBottom />
                  Toggle terminal
                </button>
              </PopoverContent>
            </Popover>
          </div>
          <div className="toolbar">
            <div className="editor-actions">
              <button
                disabled={!active}
                onClick={() => {
                  setOutput((p) => [...p, "Execution unavailable — this is an interface-only demo."]);
                  setBottom(true);
                }}
              >
                <Play className="filled-icon" />
                Execute
              </button>
              <button disabled={!active} onClick={() => updateCode("")}>
                <Eraser />
                Clear
              </button>
              <button onClick={() => inputRef.current?.click()}>
                <FilePlus2 />
                Open
              </button>
              <button disabled={!active} onClick={save}>
                <Save />
                Save
              </button>
              <button
                disabled={!active}
                onClick={() => {
                  copy(active?.code ?? "").catch(() => notify("Could not copy."));
                }}
              >
                <Copy />
                Copy
              </button>
              <button
                disabled={!active}
                onClick={() => {
                  paste().catch(() => notify("Could not paste."));
                }}
              >
                <Clipboard />
                Paste
              </button>
            </div>
            <div className="connection-actions">
              <button onClick={() => setModal("Clients")}>
                <RobloxMark />
                Clients
              </button>
              <button onClick={() => setModal("Inject")}>
                <Plug />
                Inject
              </button>
            </div>
          </div>
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            accept=".lua,.luau,.txt"
            aria-label="Open script file"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file)
                file
                  .text()
                  .then((code) => newTab(code, file.name))
                  .catch(() => notify("Could not read this file."));
              e.target.value = "";
            }}
          />
          <div className="workspace-surface">
            {isWelcome ? (
              <section className="welcome-view view-enter" key="welcome">
                <div className="welcome-left">
                  <h1>Real Executor</h1>
                  <p className="tagline">Exploiting evolved</p>
                  <div className="start-section">
                    <h3>START</h3>
                    <button onClick={() => newTab()}>
                      <Plus />
                      New Script
                    </button>
                    <button onClick={() => select("hub")}>
                      <Globe />
                      Browse Script Hub
                    </button>
                  </div>
                  <div className="recent-section">
                    <h3>RECENT</h3>
                    {saved.length ? (
                      saved.slice(-3).map((t) => (
                        <button key={t.id} onClick={() => select(t.id)}>
                          <File size={13} />
                          {t.name}
                        </button>
                      ))
                    ) : (
                      <p>No recent scripts</p>
                    )}
                  </div>
                </div>
                <div className="welcome-right">
                  <h3>GET STARTED</h3>
                  <button className="welcome-card" onClick={() => setModal("Join Discord Server")}>
                    <MessageCircle />
                    <strong>Join Discord Server</strong>
                    <ArrowUpCircle className="card-arrow" />
                  </button>
                  <button className="welcome-card" onClick={() => setModal("Upgrade Real")}>
                    <ArrowUpCircle />
                    <strong>Upgrade Real</strong>
                    <ArrowUpCircle className="card-arrow" />
                  </button>
                  <button className="welcome-card" onClick={() => setModal("Launch Roblox")}>
                    <RobloxMark />
                    <strong>Launch Roblox</strong>
                    <ArrowUpCircle className="card-arrow" />
                  </button>
                  <div className="welcome-note">
                    <span className="status-dot" />
                    Your workspace. Your way.
                  </div>
                </div>
              </section>
            ) : selected === "hub" ? (
              <section className="hub-view view-enter">
                <div className="hub-title">
                  <div>
                    <h1>Script Hub</h1>
                    <p>Browse your workspace scripts.</p>
                  </div>
                  <SlidersHorizontal size={18} />
                </div>
                <label className="search-field">
                  <Search />
                  <input aria-label="Search script hub" placeholder="Search scripts..." value={hubSearch} onChange={(e) => setHubSearch(e.target.value)} />
                </label>
                <div className="hub-empty">
                  <Bookmark size={28} />
                  <h2>Your scripts, in one place</h2>
                  <p>{saved.length ? "Select a session script below to open it." : "Save a script in the editor to see it here."}</p>
                  {saved
                    .filter((t) => t.name.toLowerCase().includes(hubSearch.toLowerCase()))
                    .map((t) => (
                      <button className="welcome-card" key={t.id} onClick={() => select(t.id)}>
                        <File />
                        <strong>{t.name}</strong>
                        <FolderOpen />
                      </button>
                    ))}
                  <button className="subtle-button" onClick={() => newTab()}>
                    Create a script
                    <Plus size={14} />
                  </button>
                </div>
              </section>
            ) : (
              <section className="code-editor view-enter" key={active?.id}>
                <div className="editor-content">
                  {lineNumbers && (
                    <div className="line-numbers">
                      {Array.from({ length: Math.max(1, (active?.code ?? "").split("\n").length) }, (_, i) => (
                        <span key={i}>{i + 1}</span>
                      ))}
                    </div>
                  )}
                  <textarea
                    style={{ fontSize }}
                    aria-label="Script editor"
                    placeholder="-- Write your Luau script here"
                    spellCheck={false}
                    value={active?.code ?? ""}
                    onChange={(e) => updateCode(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Tab") {
                        e.preventDefault();
                        const start = e.currentTarget.selectionStart;
                        const end = e.currentTarget.selectionEnd;
                        updateCode((active?.code ?? "").slice(0, start) + "    " + (active?.code ?? "").slice(end));
                        const editor = e.currentTarget;
                        requestAnimationFrame(() => {
                          editor.setSelectionRange(start + 4, start + 4);
                        });
                      }
                    }}
                  />
                </div>
                <div className="editor-status">
                  <span>Luau</span>
                  <span>UTF-8</span>
                  <span>Ln {(active?.code ?? "").split("\n").length}, Col 1</span>
                </div>
              </section>
            )}
          </div>
          <section className={`output-panel ${bottom ? "open" : ""}`}>
            <div className="panel-resize">
              <span />
            </div>
            <div className="output-heading">
              <IconButton label="Expand output" onClick={() => setBottom((v) => !v)}>
                <ExternalLink />
              </IconButton>
              {["Problems", "Roblox Output", "Terminal"].map((p) => (
                <button className={panel === p ? "selected" : ""} key={p} onClick={() => setPanel(p)}>
                  {p}
                </button>
              ))}
              <span className="injection-status">
                <span className="status-dot" />
                Not injected
              </span>
              <IconButton label={bottom ? "Collapse output" : "Show output"} onClick={() => setBottom((v) => !v)}>
                {bottom ? <ChevronDown /> : <ChevronUp />}
              </IconButton>
            </div>
            <div className="output-body">
              <div className="output-tools">
                <label className="search-field">
                  <Search />
                  <input aria-label="Search output" placeholder="Search output..." value={outputSearch} onChange={(e) => setOutputSearch(e.target.value)} />
                </label>
                <span>
                  {output.length} / {output.length}
                </span>
                <IconButton label="Clear output" onClick={() => setOutput([])}>
                  <CircleSlash />
                </IconButton>
                <IconButton
                  label="Copy output"
                  onClick={() => {
                    copy(output.join("\n")).catch(() => notify("Could not copy."));
                  }}
                >
                  <Copy />
                </IconButton>
                <IconButton label="Output options" onClick={() => setModal("Output options")}>
                  <Settings />
                </IconButton>
                <IconButton label="Erase output" onClick={() => setOutput([])}>
                  <Eraser />
                </IconButton>
              </div>
              {output.length && panel === "Terminal" ? (
                <div className="output-lines">
                  {output
                    .filter((line) => line.toLowerCase().includes(outputSearch.toLowerCase()))
                    .map((line, i) => (
                      <p key={i}>
                        <ChevronRight size={12} />
                        {line}
                      </p>
                    ))}
                </div>
              ) : (
                <div className="output-empty">
                  <Terminal size={20} />
                  <span>{panel === "Problems" ? "No problems detected" : "No output yet"}</span>
                </div>
              )}
            </div>
          </section>
        </section>
      </div>}
      {hydrated && (
        <span className="sr-only" data-testid="workspace-ready">
          Workspace ready
        </span>
      )}
      {toast && (
        <div className={`toast toast-${notificationPosition.toLowerCase().replace(" ", "-")}`} role="status">
          <Check size={15} />
          {toast}
        </div>
      )}
      <WorkspaceDialog
        modal={modal}
        setModal={setModal}
      />
    </main>
  );
}
