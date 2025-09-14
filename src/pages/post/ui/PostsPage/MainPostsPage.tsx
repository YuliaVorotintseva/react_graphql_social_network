import { useState } from "react";

import { DropdownButton } from "../../../../shared/ui/buttons/icons/dropdown/DropdownButton";
import { PostsOptions } from "./postsOptions/PostsOptions";
import { LoadingPage } from "../LoadingPage/LoadingPage";
import { PostCard } from "../PostCard/PostCard";
import {
  PostFilterType,
  useFindAllPostsQuery,
} from "../../../../shared/types/api-types";

import styles from "./MainPostPage.module.scss";

export const MainPostsPage = () => {
  const [isShowBest, setIsShowBest] = useState(false);
  const [isShowOptions, setIsShowOptions] = useState(false);

  const { data, loading } = useFindAllPostsQuery({
    variables: {
      limit: 10,
      type: isShowBest ? PostFilterType.Top : PostFilterType.New,
    },
  });

  const sortPostsByDate = () => {
    if (data && data.posts.data) {
      return [...data.posts.data].sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return dateB - dateA;
      });
    }
    return [];
  };

  const sortPostsByLikes = () => {
    if (data && data.posts.data) {
      return [...data.posts.data].sort((a, b) => b.likesCount - a.likesCount);
    }
    return [];
  };

  const handleOnClickNewPosts = () => {
    setIsShowBest(false);
    setIsShowOptions(false);
    sortPostsByDate();
  };

  const handleOnClickBestPosts = async () => {
    setIsShowBest(true);
    setIsShowOptions(false);
    sortPostsByLikes();
  };

  if (loading) {
    <LoadingPage />;
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.select__posts}>
        {isShowBest ? "Лучшее" : "Новое"}
        <DropdownButton
          onSwitchProps={() => setIsShowOptions(!isShowOptions)}
        />
        {isShowOptions && (
          <PostsOptions
            onClickNewPosts={handleOnClickNewPosts}
            onClickBestPosts={handleOnClickBestPosts}
          />
        )}
      </div>
      <div className={styles.posts}>
        {data &&
          data.posts.data &&
          data.posts.data.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </div>
  );
};
