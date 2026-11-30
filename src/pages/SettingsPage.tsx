import { useState, type FormEvent } from "react";
import { Check, Moon, ShieldCheck, Sun } from "lucide-react";
import { PageHeading } from "@/components/common/DashboardPrimitives";
import { useToast } from "@/components/layout/ToastContext";
import { useDashboardTheme } from "@/components/layout/ThemeContext";

const settingsSections = ["General", "Profile", "Appearance", "Notifications", "Security"] as const;
type SettingsSection = (typeof settingsSections)[number];
type PreferenceSetter = (value: boolean) => void;

function PreferenceSwitch({ checked, onChange, label }: { checked: boolean; onChange: PreferenceSetter; label: string }) {
  return <button type="button" className="switch" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} aria-label={label} />;
}

export function SettingsPage() {
  const [section, setSection] = useState<SettingsSection>("General");
  const [name, setName] = useState("Alex Lee");
  const [email, setEmail] = useState("alex@dashboard.ui");
  const [workspace, setWorkspace] = useState("Northstar Studio");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [orderNotifications, setOrderNotifications] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(false);
  const { theme, setTheme } = useDashboardTheme();
  const notify = useToast();

  const savePreferences = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.includes("@") || !workspace.trim()) {
      notify("Enter a workspace name, a profile name and a valid email address.");
      return;
    }
    notify("Your preferences have been saved in this browser.");
  };

  const chooseTheme = (value: "light" | "dark") => {
    setTheme(value);
  };

  return (
    <>
      <PageHeading eyebrow="PREFERENCES" title="Settings" description="Make this workspace feel like yours." />
      <div className="settings-layout">
        <nav className="settings-nav" aria-label="Settings sections" role="tablist" aria-orientation="horizontal">
          {settingsSections.map((item) => (
            <button key={item} role="tab" aria-selected={section === item} className={section === item ? "active" : ""} onClick={() => setSection(item)}>{item}</button>
          ))}
        </nav>
        <form className="card" onSubmit={savePreferences} style={{ padding: 22 }}>
          <div style={{ paddingBottom: 17, borderBottom: "1px solid hsl(var(--border))", marginBottom: 18 }}>
            <h2 style={{ fontSize: 15, margin: "0 0 5px" }}>{section} settings</h2>
            <p className="muted" style={{ fontSize: 11, margin: 0 }}>Changes are stored in this local preview only.</p>
          </div>
          {section === "General" && (
            <div className="form-grid">
              <div className="field" style={{ gridColumn: "1/-1" }}><label htmlFor="workspace-name">Workspace name</label><input id="workspace-name" className="input-control" value={workspace} onChange={(event) => setWorkspace(event.target.value)} required /></div>
              <div className="field"><label htmlFor="timezone">Timezone</label><select id="timezone" className="select-control"><option>Pacific Time (US &amp; Canada)</option><option>Eastern Time (US &amp; Canada)</option><option>UTC</option></select></div>
              <div className="field"><label htmlFor="currency">Default currency</label><select id="currency" className="select-control"><option>USD — US Dollar</option><option>EUR — Euro</option><option>GBP — Pound Sterling</option></select></div>
              <div className="field"><label htmlFor="language">Language</label><select id="language" className="select-control"><option>English (US)</option><option>English (UK)</option><option>French</option></select></div>
            </div>
          )}
          {section === "Profile" && (
            <div className="form-grid">
              <div className="field"><label htmlFor="profile-name">Full name</label><input id="profile-name" className="input-control" value={name} onChange={(event) => setName(event.target.value)} required /></div>
              <div className="field"><label htmlFor="profile-email">Email address</label><input id="profile-email" className="input-control" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
              <div className="field" style={{ gridColumn: "1/-1" }}><label htmlFor="profile-role">Role</label><input id="profile-role" className="input-control" value="Workspace administrator" readOnly /></div>
            </div>
          )}
          {section === "Appearance" && (
            <div>
              <p style={{ fontSize: 12 }}>Choose the theme that works best for your space.</p>
              <div style={{ display: "flex", gap: 12 }}>
                {(["light", "dark"] as const).map((value) => (
                  <button type="button" className={`btn ${theme === value ? "btn-primary" : ""}`} key={value} onClick={() => chooseTheme(value)}>
                    {value === "light" ? <Sun size={15} /> : <Moon size={15} />}{value === "light" ? "Light theme" : "Dark theme"}
                  </button>
                ))}
              </div>
              <div className="switch-row" style={{ marginTop: 20 }}>Use system preference <button type="button" className="btn" onClick={() => notify("System preference detection can be customized in src/app.")}>Configure</button></div>
            </div>
          )}
          {section === "Notifications" && (
            <div>
              <div className="switch-row"><div><strong>Email notifications</strong><div className="muted" style={{ fontSize: 10, marginTop: 4 }}>Receive important workspace updates by email</div></div><PreferenceSwitch checked={emailNotifications} onChange={setEmailNotifications} label="Email notifications" /></div>
              <div className="switch-row"><div><strong>Order updates</strong><div className="muted" style={{ fontSize: 10, marginTop: 4 }}>Get notified when orders need attention</div></div><PreferenceSwitch checked={orderNotifications} onChange={setOrderNotifications} label="Order updates" /></div>
              <div className="switch-row"><div><strong>Weekly summary</strong><div className="muted" style={{ fontSize: 10, marginTop: 4 }}>A short performance digest every Monday</div></div><PreferenceSwitch checked={weeklySummary} onChange={setWeeklySummary} label="Weekly summary" /></div>
            </div>
          )}
          {section === "Security" && (
            <div>
              <div className="switch-row"><div><strong>Two-factor authentication</strong><div className="muted" style={{ fontSize: 10, marginTop: 4 }}>Add an extra verification step to sign in.</div></div><button type="button" className="btn" onClick={() => notify("Authentication controls are UI-only in this preview.")}><ShieldCheck size={14} />Configure</button></div>
              <div className="switch-row"><div><strong>Password</strong><div className="muted" style={{ fontSize: 10, marginTop: 4 }}>Last updated more than 90 days ago.</div></div><button type="button" className="btn" onClick={() => notify("Password changes require a connected authentication service.")}>Change password</button></div>
              <div className="switch-row"><div><strong>Active sessions</strong><div className="muted" style={{ fontSize: 10, marginTop: 4 }}>Review devices signed into your account.</div></div><span className="muted">1 session</span></div>
            </div>
          )}
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 24, paddingTop: 16, borderTop: "1px solid hsl(var(--border))" }}>
            <button className="btn btn-primary" type="submit"><Check size={14} />Save changes</button>
          </div>
        </form>
      </div>
    </>
  );
}
