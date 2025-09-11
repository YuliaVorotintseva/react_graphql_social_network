import { useEffect, useState } from "react";

import { useGetFavoritesPosts } from "../../modal/useGetFavoritesPosts";
import type {
  FindFavouritePostsRequest,
  PostModel,
} from "../../../../shared/types/api-types";
import { PostCard } from "../PostCard/PostCard";
import { EmptyFavoritePostsPage } from "./EmptyPage/EmptyFavoritePostsPage";

import styles from "./FavoritePostsPage.module.scss";

export const FavoritePostsPage = () => {
  const [posts, setPosts] = useState<Array<PostModel> | null>(null);

  const variables: FindFavouritePostsRequest = {
    limit: 10,
  };
  const data = useGetFavoritesPosts(variables) as Array<PostModel>;

  useEffect(() => {
    if (data) {
      setPosts(data);
    }
  }, [data]);

  return (
    <div className={styles.posts}>
      {posts && posts.length > 0 ? (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      ) : (
        <EmptyFavoritePostsPage />
      )}
    </div>
  );
};
