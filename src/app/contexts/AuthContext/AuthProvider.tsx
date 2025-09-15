import { useEffect, useState, type FC, type ReactNode } from "react";

import { AuthContext } from "./AuthContext";
import type { UserModel } from "../../../shared/types/api-types";
import { LocalStorageService } from "../../../shared/services/LocalStorageService";

export type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserModel | null>(null);

  useEffect(() => {
    const storedUser = LocalStorageService.getUser();
    const token = LocalStorageService.getToken();

    if (storedUser && token) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user: currentUser, setUser: setCurrentUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};
