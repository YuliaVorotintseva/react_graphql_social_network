import {
  useDeletePostMutation,
  type PostIdRequest,
} from "../../../shared/types/api-types";

export const useDeletePost = () => {
  const [createPostMutation] = useDeletePostMutation();

  return async (input: PostIdRequest) => {
    const { data } = await createPostMutation({ variables: { input } });
    if (!data) {
      throw new Error("Creation failed: no data received");
    }
    return data;
  };
};
