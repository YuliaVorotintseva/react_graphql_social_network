import { useAuth } from "../../../shared/libs/AuthContext/useAuth";
import { LocalStorageService } from "../../../shared/services/LocalStorageService";
import {
  useUpdateUserMutation,
  type EditProfileRequest,
  type UserModel,
} from "../../../shared/types/api-types";

export const useUpdate = () => {
  const [updateUserMutation, { loading, error }] = useUpdateUserMutation();
  const { setUser } = useAuth();

  const update = async (input: EditProfileRequest) => {
    try {
      const { data } = await updateUserMutation({
        variables: { input },
      });

      if (!data || !data.userEditProfile) {
        return;
      }
      const { user } = data.userEditProfile;

      setUser(user as UserModel);
      LocalStorageService.setUser(user as UserModel);
    } catch (error: unknown) {
      console.log(error);
    }
  };

  return {
    update,
    loading,
    error,
  };
};
