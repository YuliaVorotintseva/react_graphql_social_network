import { createContext } from "react";

import type { AuthContextProps } from "../../../shared/types";

export const AuthContext = createContext<AuthContextProps | null>(null);
