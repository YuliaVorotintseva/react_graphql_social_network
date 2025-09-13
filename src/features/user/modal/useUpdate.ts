import { useAuth } from "../../../app/contexts/AuthContext/useAuth";
import { LocalStorageService } from "../../../shared/services/LocalStorageService";
import {
  useUpdateUserMutation,
  type EditProfileRequest,
  type UserModel,
} from "../../../shared/types/api-types";

export const useUpdate = () => {
  const [updateUserMutation] = useUpdateUserMutation();
  const { setUser } = useAuth();

  return async (input: EditProfileRequest) => {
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
    } catch (error) {
      console.log(error);
    }
  };
};
