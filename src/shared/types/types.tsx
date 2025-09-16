import type { UserModel } from "./api-types";

export interface RegistrationFirstStepData {
  email: string;
  password: string;
  passwordConfirm: string;
}

export interface RegistrationSecondStepFormData {
  firstName: string;
  lastName: string;
  middleName: string;
}

export type RegistrationData = RegistrationFirstStepData &
  RegistrationSecondStepFormData;

export interface AuthContextProps {
  user: UserModel | null;
  setUser: (user: UserModel | null) => void;
}

export type Theme = "light" | "dark";

export interface ThemeContextProps {
  theme: "light" | "dark";
  switchTheme: () => void;
}

export interface ServerErrorContextProps {
  serverError: string | null;
  setServerError: (err: string | null) => void;
}
