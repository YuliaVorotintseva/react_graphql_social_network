import type { UserModel } from "../../types/api-types";

export const setUser = (user: UserModel) =>
  localStorage.setItem("user", JSON.stringify(user));
