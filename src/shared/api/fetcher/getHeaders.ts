import { LocalStorageService } from "../../services/LocalStorageService";

export const getHeaders = () => {
  const token = LocalStorageService.getToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  if (token != null) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  return headers;
};
