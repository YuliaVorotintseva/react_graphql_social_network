import {
  useFindAllPostsQuery,
  type FindPostsRequest,
} from "../../../shared/types/api-types";

export const useGetPosts = (variables: FindPostsRequest) => {
  const { data } = useFindAllPostsQuery({ variables });
  if (data && data.posts.data) {
    return data.posts.data;
  }
  return null;
};
