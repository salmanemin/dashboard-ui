import { createContext, useContext, type Dispatch, type SetStateAction } from "react";

export type DashboardTheme = "light" | "dark";

interface ThemeContextValue {
  theme: DashboardTheme;
  setTheme: Dispatch<SetStateAction<DashboardTheme>>;
}

export const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  setTheme: () => undefined,
});

export function useDashboardTheme() {
  return useContext(ThemeContext);
}
