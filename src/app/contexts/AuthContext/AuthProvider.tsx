import { useEffect, useState, type FC, type ReactNode } from "react";

import type {
  LoginData,
  RegistrationData,
  UpdateUserData,
  UserProps,
} from "../../../shared/types";
import { AuthContext } from "./AuthContext";
import {
  useLogInUserMutation,
  useLogUpUserMutation,
  useUpdateUserMutation,
} from "../../../__generated__/types";

export type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setcurrentUser] = useState<UserProps | null>(null);
  const [logInUserMutation] = useLogInUserMutation();
  const [logUpUserMutation] = useLogUpUserMutation();
  const [updateUserMutation] = useUpdateUserMutation();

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
        input: { ...loginData },
      },
    });

    if (!data || !data.userSignIn) {
      return;
    }
    const { user, token } = data.userSignIn;

    if (typeof user !== "undefined" && token != null) {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      setcurrentUser(user as UserProps);
    }
  };

  const logup = async (registrationData: RegistrationData) => {
    const { data } = await logUpUserMutation({
      variables: {
        input: { ...registrationData },
      },
    });
    if (!data || !data.userSignUp) {
      return;
    }
    const { user, token } = data.userSignUp;

    if (typeof user !== "undefined" && token != null) {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      setcurrentUser(user as UserProps);
    }
  };

  const update = async (updateData: UpdateUserData) => {
    const { data } = await updateUserMutation({
      variables: {
        input: { ...updateData },
      },
    });

    if (!data || !data.userEditProfile) {
      return;
    }
    const { user } = data.userEditProfile;

    localStorage.setItem("user", JSON.stringify(user));
    setcurrentUser(user as UserProps);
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
