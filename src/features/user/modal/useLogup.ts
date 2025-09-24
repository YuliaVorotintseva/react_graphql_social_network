import { useAuth } from "../../../shared/libs/AuthContext/useAuth";
import { LocalStorageService } from "../../../shared/services/LocalStorageService";
import {
  useLogUpUserMutation,
  type SignUpRequest,
  type UserModel,
} from "../../../shared/types/api-types";
import type { RegistrationData } from "../../../shared/types/types";

export const useLogup = () => {
  const [logUpUserMutation, { loading, error }] = useLogUpUserMutation();
  const { setUser } = useAuth();

  const logup = async (registrationData: RegistrationData) => {
    try {
      const input: SignUpRequest = {
        email: registrationData.email,
        password: registrationData.password,
        passwordConfirm: registrationData.passwordConfirm,
      };
      const { data } = await logUpUserMutation({
        variables: { input },
      });

      if (!data || !data.userSignUp) {
        throw new Error("Logup failed: no data received");
      }
      const { user, token } = data.userSignUp;

      if (user && token != null) {
        const newUser: UserModel = {
          id: crypto.randomUUID(),
          firstName: registrationData.firstName,
          lastName: registrationData.lastName,
          middleName: registrationData.middleName,
          email: registrationData.email,
          createdAt: Number.parseInt(Date.now().toString()).toString(),
          updatedAt: Number.parseInt(Date.now().toString()).toString(),
        };

        LocalStorageService.setUser(newUser);
        LocalStorageService.setToken(token);
        setUser(newUser);
      }
    } catch (error: unknown) {
      console.log(error);
    }
  };

  return {
    logup,
    loading,
    error,
  };
};
