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
  type SignUpRequest,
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

    if (token != null) {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      setcurrentUser(user as UserProps);
    }
  };

  const logup = async (registrationData: RegistrationData) => {
    const input: SignUpRequest = {
      email: registrationData.email,
      password: registrationData.password,
      passwordConfirm: registrationData.passwordConfirm,
    };
    const { data } = await logUpUserMutation({
      variables: { input },
    });

    if (!data || !data.userSignUp) {
      return;
    }
    const { user, token } = data.userSignUp;

    if (user && token != null) {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);

      const newUser: UserProps = {
        id: crypto.randomUUID(),
        firstName: user.firstName || "unknown",
        lastName: user.lastName || "unknown",
        middleName: user.middleName || "unknown",
        email: user.email,
        password: registrationData.password,
        createdAt: Number.parseInt(Date.now().toString()).toString(),
      };
      setcurrentUser(newUser);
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
