import type { UserModel } from "./api-types";

/**export interface RegistrationData {
  email: string;
  password: string;
  passwordConfirm: string;
  firstName: string;
  lastName: string;
  middleName: string;
}**/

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
}

export interface ThemeContextProps {
  theme: "light" | "dark";
  switchTheme: () => void;
}
