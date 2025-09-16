import { useState, type FC, type ReactNode } from "react";

import { AuthContext } from "./AuthContext";
import type { UserModel } from "../../types/api-types";
import { LocalStorageService } from "../../services/LocalStorageService";

export type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserModel | null>(() => {
    const storedUser = LocalStorageService.getUser();
    const token = LocalStorageService.getToken();

    return storedUser && token ? JSON.parse(storedUser) : null;
  });

  return (
    <AuthContext.Provider
      value={{ user: currentUser, setUser: setCurrentUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};
