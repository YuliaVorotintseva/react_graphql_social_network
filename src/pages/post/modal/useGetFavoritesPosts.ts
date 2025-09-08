import { useFindFavoritesPostsQuery } from "../../../shared/types/api-types";

export const useGetFavoritesPosts = () => {
  const { data } = useFindFavoritesPostsQuery();
  if (!data || !data.favouritePosts.data) {
    throw new Error("Search failed: no data received");
  }
  return data.favouritePosts.data;
};
