import { LocalStorageService } from "../../../../../shared/services/LocalStorageService";

export const logout = () => {
  LocalStorageService.removeUser();
  LocalStorageService.removeToken();
};
