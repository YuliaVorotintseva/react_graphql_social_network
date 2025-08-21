import { useEffect, useState, type FC, type ReactNode } from "react";
import { useMutation } from "@apollo/client";

import { LogInUser, LogUpUser, UpdateUser } from "../../apollo/mutations";
import type {
  LoginData,
  RegistrationData,
  UpdateUserData,
  UserProps,
} from "../../../shared/types";
import { AuthContext } from "./AuthContext";

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setcurrentUser] = useState<UserProps | null>(null);
  const [logInUserMutation] = useMutation(LogInUser);
  const [logUpUserMutation] = useMutation(LogUpUser);
  const [updateUserMutation] = useMutation(UpdateUser);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (storedUser && token) {
      setcurrentUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (loginData: LoginData) => {
    const { data } = await logInUserMutation({
      variables: {
        loginData: { ...loginData },
      },
    });
    const { user, token } = data.login;

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", token);
    setcurrentUser(user);
  };

  const logup = async (registrationData: RegistrationData) => {
    const { data } = await logUpUserMutation({
      variables: {
        registrationData: { ...registrationData },
      },
    });
    const { user, token } = data.logup;

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", token);
    setcurrentUser(user);
  };

  const update = async (updateData: UpdateUserData) => {
    const { data } = await updateUserMutation({
      variables: {
        updateData: { ...updateData },
      },
    });
    const { user } = data.update;

    localStorage.setItem("user", JSON.stringify(user));
    setcurrentUser(user);
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setcurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user: currentUser, login, logup, update, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
