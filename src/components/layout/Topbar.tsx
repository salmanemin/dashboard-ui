import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Bell,
  ChevronDown,
  CircleHelp,
  Github,
  LogOut,
  Menu,
  Moon,
  Package,
  Search,
  Settings,
  ShoppingBag,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { navigationItems } from "@/config/navigation";
import { Avatar } from "@/components/common/DashboardPrimitives";
import { useToast } from "@/components/layout/ToastContext";

interface TopbarProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onToggleSidebar: () => void;
}

interface SearchResult {
  label: string;
  path: string;
  icon: LucideIcon;
}

export function Topbar({ theme, onToggleTheme, onToggleSidebar }: TopbarProps) {
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menu, setMenu] = useState<"notifications" | "profile" | null>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const notify = useToast();
  const title =
    navigationItems.find((item) => item.path === location.pathname)?.label ??
    (location.pathname.startsWith("/users/") ? "User details" : location.pathname.startsWith("/orders/") ? "Order details" : "Dashboard");
  const results = navigationItems.filter((item) => item.label.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    const dismissOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !searchPanelRef.current?.contains(event.target)) setSearchOpen(false);
    };
    document.addEventListener("pointerdown", dismissOnOutsideClick);
    return () => document.removeEventListener("pointerdown", dismissOnOutsideClick);
  }, []);

  const goTo = (path: string) => {
    navigate(path);
    setSearch("");
    setSearchOpen(false);
    setMenu(null);
  };

  return (
    <header className="topbar">
      <div style={{ display: "flex", alignItems: "center", gap: 13, minWidth: 0 }}>
        <button className="icon-btn" aria-label="Toggle navigation" onClick={onToggleSidebar}><Menu size={18} /></button>
        <div className="hide-mobile" style={{ fontSize: 12, color: "hsl(var(--muted-foreground))" }}>
          Workspace <span style={{ margin: "0 7px" }}>/</span>
          <strong style={{ color: "hsl(var(--foreground))", fontWeight: 500 }}>{title}</strong>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
        <div className="dropdown topbar-search" style={{ position: "relative" }} ref={searchPanelRef}>
          <div className="search-wrap">
            <Search size={15} />
            <input
              aria-label="Search dashboard pages"
              className="input-control topbar-search-input"
              placeholder="Search anything..."
              value={search}
              onChange={(event) => { setSearch(event.target.value); setSearchOpen(true); }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setSearchOpen(false);
                if (event.key === "Enter" && results[0]) goTo(results[0].path);
              }}
            />
          </div>
          {searchOpen && search && (
            <div className="dropdown-panel" style={{ width: 260 }}>
              <div className="menu-title">Pages</div>
              {results.length ? results.map((result) => {
                const Icon = result.icon;
                return (
                  <button key={result.path} onClick={() => goTo(result.path)}>
                    <Icon size={15} />{result.label}<ArrowRight size={13} style={{ marginLeft: "auto" }} />
                  </button>
                );
              }) : <div style={{ padding: 11, fontSize: 12 }} className="muted">No pages match “{search}”</div>}
            </div>
          )}
        </div>
        <a
          className="github-link"
          href="https://github.com/salmanemin"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Salman Emin's GitHub profile"
          title="Salman Emin on GitHub"
        >
          <Github size={16} aria-hidden="true" />
          <span className="github-label">GitHub</span>
        </a>
        <div className="dropdown">
          <button className="icon-btn" aria-label="Notifications" aria-expanded={menu === "notifications"} onClick={() => setMenu(menu === "notifications" ? null : "notifications")}>
            <Bell size={17} />
            <span aria-label="2 new notifications" style={{ position: "absolute", width: 6, height: 6, borderRadius: 10, background: "hsl(var(--primary))", margin: "-15px 0 0 13px", border: "1px solid hsl(var(--background))" }} />
          </button>
          {menu === "notifications" && (
            <div className="dropdown-panel" style={{ width: 290 }}>
              <div className="menu-title">Notifications <span style={{ float: "right", color: "hsl(var(--primary))", fontWeight: 500 }}>2 new</span></div>
              <button onClick={() => { notify("Order ORD-8791 opened"); goTo("/orders/ORD-8791"); }}>
                <ShoppingBag size={16} />
                <span><strong>New order received</strong><br /><small className="muted">Maya Chen · 12 min ago</small></span>
              </button>
              <button onClick={() => { notify("Inventory details opened"); goTo("/products"); }}>
                <Package size={16} />
                <span><strong>Low inventory alert</strong><br /><small className="muted">Field notebook set · 48 min ago</small></span>
              </button>
            </div>
          )}
        </div>
        <button className="icon-btn" aria-label="Toggle color theme" onClick={onToggleTheme}>{theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}</button>
        <div className="dropdown">
          <button
            aria-expanded={menu === "profile"}
            onClick={() => setMenu(menu === "profile" ? null : "profile")}
            style={{ display: "flex", alignItems: "center", gap: 8, border: 0, background: "transparent", cursor: "pointer", padding: "3px 0 3px 5px", color: "inherit" }}
          >
            <Avatar initials="AL" /><span className="hide-mobile" style={{ fontSize: 11, fontWeight: 600 }}>Alex Lee</span><ChevronDown size={13} className="hide-mobile" />
          </button>
          {menu === "profile" && (
            <div className="dropdown-panel">
              <div className="menu-title">Alex Lee<br /><small className="muted" style={{ fontWeight: 400 }}>alex@dashboard.ui</small></div>
              <button onClick={() => goTo("/settings")}><Settings size={15} />Account settings</button>
              <button onClick={() => { notify("You are viewing a local demo workspace"); setMenu(null); }}><CircleHelp size={15} />Help &amp; support</button>
              <button onClick={() => { notify("This is a local preview; no session to sign out"); setMenu(null); }}><LogOut size={15} />Sign out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
