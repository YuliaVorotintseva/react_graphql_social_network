import { useFindFavoritesPostsQuery } from "../../../../shared/types/api-types";
import { PostCard } from "../PostCard/PostCard";
import { EmptyFavoritePostsPage } from "./EmptyPage/EmptyFavoritePostsPage";

import styles from "./FavoritePostsPage.module.scss";

export const FavoritePostsPage = () => {
  const { data } = useFindFavoritesPostsQuery({
    variables: {
      limit: 10,
    },
  });

  return (
    <div className={styles.posts}>
      {data?.favouritePosts.data && data.favouritePosts.data.length > 0 ? (
        data.favouritePosts.data.map((post) => (
          <PostCard key={post.id} post={post} />
        ))
      ) : (
        <EmptyFavoritePostsPage />
      )}
    </div>
  );
};
