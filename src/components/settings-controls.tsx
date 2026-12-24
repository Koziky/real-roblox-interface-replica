import type { ReactNode } from "react";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
export function SettingRow({ icon, title, description, children }: { icon: ReactNode; title: string; description: string; children: ReactNode }) {
  return <div className="real-setting-row"><span className="setting-symbol">{icon}</span><div className="setting-copy"><strong>{title}</strong><p>{description}</p></div><div className="setting-control">{children}</div></div>;
}
export function SettingsSelect({ label, value, values, change }: { label: string; value: string; values: string[]; change: (value: string) => void }) {
  return <Select value={value} onValueChange={change}><SelectTrigger aria-label={label} className="settings-select"><SelectValue /></SelectTrigger><SelectContent>{values.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select>;
}
export function SettingsToggle({ label, value, change }: { label: string; value: boolean; change: (value: boolean) => void }) { return <Switch className="real-settings-switch" aria-label={label} checked={value} onCheckedChange={change} />; }