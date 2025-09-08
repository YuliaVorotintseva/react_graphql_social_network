import {
  useCreatePostMutation,
  type CreatePostRequest,
} from "../../../shared/types/api-types";

export const useCreatePost = () => {
  const [createPostMutation] = useCreatePostMutation();

  return async (input: CreatePostRequest) => {
    const { data } = await createPostMutation({ variables: { input } });
    if (!data) {
      throw new Error("Creation failed: no data received");
    }
  };
};
