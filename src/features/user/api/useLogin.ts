import { setToken } from "../../../shared/api/store/setToken";
import { setUser } from "../../../shared/api/store/setUser";
import {
  useLogInUserMutation,
  type SignInRequest,
  type UserModel,
} from "../../../shared/types/api-types";

export const useLogin = () => {
  const [logInUserMutation] = useLogInUserMutation();

  return async (input: SignInRequest) => {
    const { data } = await logInUserMutation({
      variables: { input },
    });

    if (!data || !data.userSignIn) {
      return;
    }
    const { user, token } = data.userSignIn;

    if (token != null) {
      setUser(user as UserModel);
      setToken(token);
    }
  };
};
