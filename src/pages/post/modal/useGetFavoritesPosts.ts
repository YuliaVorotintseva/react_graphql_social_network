import {
  useFindFavoritesPostsQuery,
  type FindFavouritePostsRequest,
} from "../../../shared/types/api-types";

export const useGetFavoritesPosts = (variables: FindFavouritePostsRequest) => {
  const { data } = useFindFavoritesPostsQuery({ variables });
  if (data && data.favouritePosts.data) {
    return data.favouritePosts.data;
  }
  return null;
};
