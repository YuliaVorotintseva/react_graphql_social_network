import { LocalStorageService } from "../../../shared/services/LocalStorageService";
import {
  useLogInUserMutation,
  type SignInRequest,
  type UserModel,
} from "../../../shared/types/api-types";

export const useLogin = () => {
  const [logInUserMutation] = useLogInUserMutation();

  return async (input: SignInRequest) => {
    try {
      const { data } = await logInUserMutation({
        variables: { input },
      });

      if (!data || !data.userSignIn) {
        throw new Error("Login failed: no data received");
      }
      const { user, token } = data.userSignIn;

      if (!token) {
        throw new Error("Login failed: no token received");
      }

      LocalStorageService.setUser(user as UserModel);
      LocalStorageService.setToken(token);
    } catch (error) {
      console.log(error);
    }
  };
};
