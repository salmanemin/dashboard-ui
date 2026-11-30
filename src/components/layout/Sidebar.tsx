import { NavLink } from "react-router-dom";
import { navigationItems } from "@/config/navigation";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
}

export function Sidebar({ collapsed, mobileOpen }: SidebarProps) {
  return (
    <aside className={`sidebar ${collapsed ? "is-collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
      <div className="sidebar-logo">
        <span className="brand-mark">d.</span>
        <strong className="brand-name" style={{ fontSize: 15, letterSpacing: "-.04em" }}>
          dashboard<span style={{ fontWeight: 400, color: "hsl(var(--muted-foreground))" }}>ui</span>
        </strong>
      </div>
      <nav aria-label="Main navigation">
        <div className="nav-caption">Workspace</div>
        {navigationItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            title={collapsed ? label : undefined}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <Icon size={17} />
            <span className="nav-label">{label}</span>
            {label === "Messages" && <span className="nav-label" style={{ marginLeft: "auto", fontSize: 10, opacity: 0.75 }}>2</span>}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-note">
        <strong style={{ color: "hsl(var(--foreground))" }}>Local preview</strong>
        <br />
        Sample workspace data lives in <code>src/data</code>. Connect your own service when ready.
      </div>
    </aside>
  );
}
