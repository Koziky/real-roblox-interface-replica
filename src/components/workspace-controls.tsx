import { type ReactNode } from "react";
import { Code2, Users } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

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

export function WorkspaceDialog({ modal, setModal }: { modal: string | null; setModal: (value: string | null) => void }) {
  return (
    <Dialog
      open={modal !== null}
      onOpenChange={(open) => {
        if (!open) setModal(null);
      }}
    >
      <DialogContent className="real-dialog">
        <div className="dialog-icon">
          {modal === "Clients" ? <Users size={23} /> : <RealMark />}
        </div>
        <DialogTitle>{modal}</DialogTitle>
        <DialogDescription>This workspace is an interface-only recreation of Real.</DialogDescription>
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
        <button className="dialog-done" onClick={() => setModal(null)}>
          Done
        </button>
      </DialogContent>
    </Dialog>
  );
}
