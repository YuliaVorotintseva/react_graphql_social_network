import { createContext } from "react";

import type { ThemeContextProps } from "../../../shared/types";

export const ThemeContext = createContext<ThemeContextProps | null>(null);
