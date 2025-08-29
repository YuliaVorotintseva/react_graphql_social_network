import { setContext } from "@apollo/client/link/context";

export const authLink = setContext((_, { headers }) => {
  const user = localStorage.getItem("user");
  const token = localStorage.getItem("token");

  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
      "user-id": user ? JSON.parse(user).id : "",
    },
  };
});
