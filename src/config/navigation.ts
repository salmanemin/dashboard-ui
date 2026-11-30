import {
  Activity,
  FileBarChart2,
  LayoutDashboard,
  Mail,
  Package,
  Settings,
  ShoppingCart,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface NavigationItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

export const navigationItems: NavigationItem[] = [
  { label: "Overview", path: "/", icon: LayoutDashboard },
  { label: "Analytics", path: "/analytics", icon: Activity },
  { label: "Users", path: "/users", icon: Users },
  { label: "Products", path: "/products", icon: Package },
  { label: "Orders", path: "/orders", icon: ShoppingCart },
  { label: "Messages", path: "/messages", icon: Mail },
  { label: "Reports", path: "/reports", icon: FileBarChart2 },
  { label: "Settings", path: "/settings", icon: Settings },
];
