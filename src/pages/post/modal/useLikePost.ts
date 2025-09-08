import {
  useLikePostMutation,
  type PostIdRequest,
} from "../../../shared/types/api-types";

export const useLikePost = () => {
  const [likePostMutation] = useLikePostMutation();

  return async (input: PostIdRequest) => {
    const { data } = await likePostMutation({ variables: { input } });
    if (!data) {
      throw new Error("Post updating failed: no data received");
    }
  };
};
