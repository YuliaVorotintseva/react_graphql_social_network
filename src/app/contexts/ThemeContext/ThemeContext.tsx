import { createContext } from "react";

import type { ThemeContextProps } from "../../../shared/types/types";

export const ThemeContext = createContext<ThemeContextProps | null>(null);
