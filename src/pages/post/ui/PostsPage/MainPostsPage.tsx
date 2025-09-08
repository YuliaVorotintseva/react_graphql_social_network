import { useEffect, useState } from "react";

import { DropdownButton } from "../../../../shared/ui/buttons/icons/dropdown/DropdownButton";
import { PostsOptions } from "./postsOptions/PostsOptions";
import { useGetPosts } from "../../modal/useGetPosts";
import { PostCard } from "../PostCard/PostCard";
import {
  PostFilterType,
  type FindPostsRequest,
  type PostModel,
} from "../../../../shared/types/api-types";

import styles from "./MainPostPage.module.scss";

export const MainPostsPage = () => {
  const [isShowBest, setIsShowBest] = useState(false);
  const [isShowOptions, setIsShowOptions] = useState(false);
  const [posts, setPosts] = useState<Array<PostModel> | null>(null);

  const variables: FindPostsRequest = {
    limit: 10,
    type: isShowBest ? PostFilterType.Top : PostFilterType.New,
  };
  const data = useGetPosts(variables) as Array<PostModel>;

  useEffect(() => {
    if (data) {
      setPosts(data);
    }
  }, [data]);

  const sortPostsByDate = () => {
    if (posts) {
      return [...posts].sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return dateB - dateA;
      });
    }
    return [];
  };

  const sortPostsByLikes = () => {
    if (posts) {
      return [...posts].sort((a, b) => b.likesCount - a.likesCount);
    }
    return [];
  };

  const handleOnClickNewPosts = () => {
    setIsShowBest(false);
    setIsShowOptions(false);
    setPosts(sortPostsByDate());
  };

  const handleOnClickBestPosts = async () => {
    setIsShowBest(true);
    setIsShowOptions(false);
    setPosts(sortPostsByLikes());
  };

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
        {posts && posts.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </div>
  );
};
