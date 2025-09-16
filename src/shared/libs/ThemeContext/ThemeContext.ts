import { createContext } from "react";

import type { ThemeContextProps } from "../../types/types";

export const ThemeContext = createContext<ThemeContextProps | null>(null);
