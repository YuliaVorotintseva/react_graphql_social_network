import {
  useUnlikePostMutation,
  type PostIdRequest,
} from "../../../shared/types/api-types";

export const useUnlikePost = () => {
  const [unlikePostMutation] = useUnlikePostMutation();

  return async (input: PostIdRequest) => {
    const { data } = await unlikePostMutation({ variables: { input } });
    if (!data) {
      throw new Error("Post updating failed: no data received");
    }
  };
};
