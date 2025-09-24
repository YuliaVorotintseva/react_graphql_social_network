import { useAuth } from "../../../shared/libs/AuthContext/useAuth";
import { LocalStorageService } from "../../../shared/services/LocalStorageService";
import {
  useLogInUserMutation,
  type SignInRequest,
  type UserModel,
} from "../../../shared/types/api-types";

export const useLogin = () => {
  const [logInUserMutation, { loading, error }] = useLogInUserMutation();
  const { setUser } = useAuth();

  const login = async (input: SignInRequest) => {
    try {
      const { data } = await logInUserMutation({
        variables: { input },
      });

      if (!data || !data.userSignIn) {
        throw new Error("Login failed: no user data received");
      }
      const { user, token } = data.userSignIn;

      if (!token) {
        throw new Error("Login failed: no token received");
      }

      LocalStorageService.setUser(user as UserModel);
      LocalStorageService.setToken(token);
      setUser(user as UserModel);
    } catch (error: unknown) {
      console.log(error);
    }
  };

  return {
    login,
    loading,
    error,
  };
};
