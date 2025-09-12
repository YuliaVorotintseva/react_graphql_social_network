import { createContext } from "react";

import type { ServerErrorContextProps } from "../../../shared/types/types";

export const ServerErrorContext = createContext<ServerErrorContextProps | null>(
  null,
);
