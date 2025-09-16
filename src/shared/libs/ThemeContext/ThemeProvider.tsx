import { useState, type FC, type ReactNode } from "react";

import { ThemeContext } from "./ThemeContext";
import type { Theme } from "../../types/types";
import { LocalStorageService } from "../../services/LocalStorageService";

type ThemeProviderProps = {
  children: ReactNode;
};

export const ThemeProvider: FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const storedTheme = LocalStorageService.getTheme() as Theme;
    document.documentElement.setAttribute("data-theme", storedTheme);
    return storedTheme || "light";
  });

  const switchTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    LocalStorageService.setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, switchTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
