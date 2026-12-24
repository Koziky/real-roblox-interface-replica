import { useState } from "react";
import { ArrowUpCircle, Bookmark, File, FolderOpen, Globe, MessageCircle, Plus, Search, SlidersHorizontal } from "lucide-react";
import { RobloxMark } from "./workspace-controls";
import type { ScriptTab } from "./workspace-model";
export function WorkspaceWelcome({ isWelcome, saved, newTab, select, setModal }: { isWelcome: boolean; saved: ScriptTab[]; newTab: (code?: string, name?: string) => void; select: (id: string) => void; setModal: (value: string | null) => void }) {
const [hubSearch, setHubSearch] = useState("");
return isWelcome ? (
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
            ) : (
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
);
}
