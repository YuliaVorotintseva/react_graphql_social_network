import {
  useFindMyPostsQuery,
  type FindMyPostsRequest,
} from "../../../shared/types/api-types";

export const useGetMyPosts = (variables: FindMyPostsRequest) => {
  const { data } = useFindMyPostsQuery({ variables });
  if (data && data.myPosts.data) {
    return data.myPosts.data;
  }
  return null;
};
