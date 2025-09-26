import { useFindFavoritesPostsQuery } from "../../../../shared/types/api-types";
import { EmptyFavoritePostsPage } from "./EmptyPage/EmptyFavoritePostsPage";
import { LoadingPage } from "../../../../widgets/Layout/ui/MainLayout/ui/LoadingPage/LoadingPage";
import { PostCard } from "../PostCard/PostCard";

import styles from "./FavoritePostsPage.module.scss";

export const FavoritePostsPage = () => {
  const { data, loading, refetch } = useFindFavoritesPostsQuery({
    variables: {
      limit: 10,
    },
  });

  if (loading) {
    return <LoadingPage />;
  }

  return (
    <div className={styles.posts}>
      {data?.favouritePosts.data && data.favouritePosts.data.length > 0 ? (
        data.favouritePosts.data.map((post) => (
          <PostCard key={post.id} post={post} refetch={refetch} />
        ))
      ) : (
        <EmptyFavoritePostsPage />
      )}
    </div>
  );
};
