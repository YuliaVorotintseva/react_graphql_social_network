import { removeToken } from "../../../../../shared/api/store/removeToken";
import { removeUser } from "../../../../../shared/api/store/removeUser";

export const logout = () => {
  removeUser();
  removeToken();
};
