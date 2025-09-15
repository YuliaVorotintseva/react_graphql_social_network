import type { UserModel } from "../types/api-types";

export const LocalStorageService = {
  getUser: () => localStorage.getItem("user"),
  setUser: (user: UserModel) =>
    localStorage.setItem("user", JSON.stringify(user)),
  removeUser: () => localStorage.removeItem("user"),
  setToken: (token: string) => localStorage.setItem("token", token),
  getToken: () => localStorage.getItem("token"),
  removeToken: () => localStorage.removeItem("token"),
  getTheme: () => localStorage.getItem("theme"),
  setTheme: (newTheme: "light" | "dark") =>
    localStorage.setItem("theme", newTheme),
};
