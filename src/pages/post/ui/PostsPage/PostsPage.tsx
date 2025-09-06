import { useState } from "react";

import { DropdownButton } from "../../../../shared/ui/buttons/icons/dropdown/DropdownButton";
import {
  PostFilterType,
  type FindPostsRequest,
} from "../../../../shared/types/api-types";
import { PostsOptions } from "./postsOptions/PostsOptions";
import { useGetPosts } from "../../modal/useGetPosts";
import { PostCard } from "../PostCard/PostCard";

import styles from "./PostPage.module.scss";

export const PostsPage = () => {
  const [isShowBest, setIsShowBest] = useState(false);
  const [isShowOptions, setIsShowOptions] = useState(false);

  const variables: FindPostsRequest = {
    afterCursor: "cursor_string_from_previous_response",
    limit: 10,
    type: isShowBest ? PostFilterType.Top : PostFilterType.New,
  };
  const posts = useGetPosts(variables);

  const handleOnClickNewPosts = () => {
    setIsShowBest(false);
    setIsShowOptions(false);
  };

  const handleOnClickBestPosts = () => {
    setIsShowBest(true);
    setIsShowOptions(false);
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
        {posts && posts.map((post) => <PostCard post={post} />)}
      </div>
    </div>
  );
};
