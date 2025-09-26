import { createContext } from "react";

import type { ServerErrorContextProps } from "../../types/types";

export const ServerErrorContext = createContext<ServerErrorContextProps | null>(
  null,
);
