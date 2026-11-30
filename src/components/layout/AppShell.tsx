import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { ToastProvider } from "@/components/layout/ToastContext";
import { ThemeContext, type DashboardTheme } from "@/components/layout/ThemeContext";

function WorkspaceShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<DashboardTheme>(() =>
    localStorage.getItem("dashboard-theme") === "dark" ? "dark" : "light",
  );
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("dashboard-theme", theme);
  }, [theme]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const toggleSidebar = () => {
    if (window.innerWidth < 761) setMobileOpen((open) => !open);
    else setCollapsed((isCollapsed) => !isCollapsed);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className="app-shell" style={{ display: "flex" }}>
        <div className={`mobile-overlay ${mobileOpen ? "show" : ""}`} onClick={() => setMobileOpen(false)} />
        <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} />
        <main className="main-area">
          <Topbar
            theme={theme}
            onToggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")}
            onToggleSidebar={toggleSidebar}
          />
          <div className="content">{children}</div>
        </main>
      </div>
    </ThemeContext.Provider>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return <ToastProvider><WorkspaceShell>{children}</WorkspaceShell></ToastProvider>;
}
