import { LocalStorageService } from "../../../shared/services/LocalStorageService";
import {
  useUpdateUserMutation,
  type EditProfileRequest,
  type UserModel,
} from "../../../shared/types/api-types";

export const useUpdate = () => {
  const [updateUserMutation] = useUpdateUserMutation();

  return async (input: EditProfileRequest) => {
    try {
      const { data } = await updateUserMutation({
        variables: { input },
      });

      if (!data || !data.userEditProfile) {
        return;
      }
      const { user } = data.userEditProfile;

      LocalStorageService.setUser(user as UserModel);
    } catch (error) {
      console.log(error);
    }
  };
};
