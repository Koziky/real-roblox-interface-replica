import { type ReactNode } from "react";
import { Code2, Minus, Plus, Settings, Users } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";

export function RealMark({ small = false }: { small?: boolean }) {
  return (
    <svg width={small ? 13 : 26} height={small ? 13 : 26} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.7" strokeLinecap="round">
        <path d="M3 14c4 2 6-8 11-9m-9 15C11 22 14 6 20 5M9 24C16 24 19 8 25 7M3 8c3 1 4-3 7-3M16 24c4-2 6-10 9-12" />
      </g>
    </svg>
  );
}
export function IconButton({
  label,
  children,
  onClick,
  className = "",
}: {
  label: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button type="button" className={`icon-button ${className}`} aria-label={label} title={label} onClick={onClick}>
      {children}
    </button>
  );
}
export function RobloxMark() {
  return (
    <span className="roblox-mark" aria-hidden="true">
      <span />
    </span>
  );
}

export function WorkspaceDialog({
  modal,
  setModal,
  motion,
  setMotion,
  lineNumbers,
  setLineNumbers,
  fontSize,
  setFontSize,
}: {
  modal: string | null;
  setModal: (value: string | null) => void;
  motion: boolean;
  setMotion: (value: boolean) => void;
  lineNumbers: boolean;
  setLineNumbers: (value: boolean) => void;
  fontSize: number;
  setFontSize: React.Dispatch<React.SetStateAction<number>>;
}) {
  return (
    <Dialog
      open={modal !== null}
      onOpenChange={(open) => {
        if (!open) setModal(null);
      }}
    >
      <DialogContent className="real-dialog">
        <div className="dialog-icon">
          {modal === "Settings" ? <Settings size={23} /> : modal === "Clients" ? <Users size={23} /> : <RealMark />}
        </div>
        <DialogTitle>{modal}</DialogTitle>
        <DialogDescription>
          {modal === "Settings"
            ? "Make the workspace feel like yours."
            : "This workspace is an interface-only recreation of Real."}
        </DialogDescription>
        {modal === "Settings" ? (
          <div className="settings-list">
            <label>
              <span>
                <strong>Interface animations</strong>
                <small>Smooth transitions and interaction effects</small>
              </span>
              <Switch checked={motion} onCheckedChange={setMotion} aria-label="Interface animations" />
            </label>
            <label>
              <span>
                <strong>Line numbers</strong>
                <small>Show line numbers in the script editor</small>
              </span>
              <Switch checked={lineNumbers} onCheckedChange={setLineNumbers} aria-label="Line numbers" />
            </label>
            <div className="font-setting">
              <span>
                <strong>Editor font size</strong>
                <small>{fontSize}px</small>
              </span>
              <div className="font-controls">
                <IconButton label="Decrease font size" onClick={() => setFontSize((n) => Math.max(10, n - 1))}>
                  <Minus />
                </IconButton>
                <IconButton label="Increase font size" onClick={() => setFontSize((n) => Math.min(24, n + 1))}>
                  <Plus />
                </IconButton>
              </div>
            </div>
          </div>
        ) : (
          <div className="dialog-empty">
            <Code2 size={28} />
            <p>
              {modal === "Clients"
                ? "No Roblox clients connected"
                : modal === "Inject"
                  ? "Roblox injection is not available in this web demo."
                  : modal === "Launch Roblox"
                    ? "This web demo does not launch or connect to Roblox."
                    : modal === "Join Discord Server"
                      ? "No Discord invitation is connected to this demo."
                      : modal === "Upgrade Real"
                        ? "There are no purchases or subscriptions in this demo."
                        : "Output stays in this session only."}
            </p>
          </div>
        )}
        <button className="dialog-done" onClick={() => setModal(null)}>
          Done
        </button>
      </DialogContent>
    </Dialog>
  );
}
