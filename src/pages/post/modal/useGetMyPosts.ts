import { useFindMyPostsQuery } from "../../../shared/types/api-types";

export const useGetMyPosts = () => {
  const { data } = useFindMyPostsQuery();
  if (!data || !data.myPosts.data) {
    throw new Error("Search failed: no data received");
  }
  return data.myPosts.data;
};
