import { useContext } from "react";

import { ServerErrorContext } from "./ServerErrorContext";

export const useServerError = () => {
  const context = useContext(ServerErrorContext);
  if (!context) {
    throw new Error(
      "useServerError must be used within an ServerErrorProvider",
    );
  }
  return context;
};
