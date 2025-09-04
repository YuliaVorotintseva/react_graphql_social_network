import { setUser } from "../../../shared/api/store/setUser";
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

      setUser(user as UserModel);
    } catch (error) {
      console.log(error);
    }
  };
};
