import { useEffect, useState, type FC, type ReactNode } from "react";
import axios from "axios";

import { ServerErrorContext } from "./ServerErrorContext";

type ServerErrorProviderProps = {
  children: ReactNode;
};

export const ServerErrorProvider: FC<ServerErrorProviderProps> = ({
  children,
}) => {
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    const interceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 500) {
          setServerError("Сервер временно недоступен");
        }
        return Promise.reject(error);
      },
    );

    return () => axios.interceptors.response.eject(interceptor);
  }, []);

  return (
    <ServerErrorContext.Provider value={{ serverError, setServerError }}>
      {children}
    </ServerErrorContext.Provider>
  );
};
