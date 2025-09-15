import { setContext } from "@apollo/client/link/context";
import { LocalStorageService } from "../../../services/LocalStorageService";

export const authLink = setContext((_, { headers }) => {
  const user = LocalStorageService.getUser();
  const token = LocalStorageService.getToken();

  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
      "user-id": user ? JSON.parse(user).id : "",
    },
  };
});
