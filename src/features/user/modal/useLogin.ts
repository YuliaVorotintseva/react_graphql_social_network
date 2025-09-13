import { useAuth } from "../../../app/contexts/AuthContext/useAuth";
import { LocalStorageService } from "../../../shared/services/LocalStorageService";
import {
  useLogInUserMutation,
  type SignInRequest,
  type UserModel,
} from "../../../shared/types/api-types";

export const useLogin = () => {
  const [logInUserMutation] = useLogInUserMutation();
  const { setUser } = useAuth();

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

      setUser(user as UserModel);
      LocalStorageService.setUser(user as UserModel);
      LocalStorageService.setToken(token);
    } catch (error) {
      console.log(error);
    }
  };
};
