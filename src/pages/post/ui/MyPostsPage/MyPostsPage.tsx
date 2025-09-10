import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import type {
  PostModel,
  FindMyPostsRequest,
} from "../../../../shared/types/api-types";
import { useAuth } from "../../../../app/contexts/AuthContext/useAuth";
import { Button } from "../../../../shared/ui/buttons/primary/Button";
import { useGetMyPosts } from "../../modal/useGetMyPosts";
import { PostCard } from "../PostCard/PostCard";

import styles from "./MyPostsPage.module.scss";

export const MyPostsPage = () => {
  const [posts, setPosts] = useState<Array<PostModel> | null>(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const text = "Lorem ipsum dolor sit amet consectetur adipisicing elit.";

  const variables: FindMyPostsRequest = {
    limit: 10,
  };
  const data = useGetMyPosts(variables) as Array<PostModel>;

  useEffect(() => {
    if (data) {
      setPosts(data);
    }
  }, [data]);

  return (
    <div className={styles.wrap}>
      <div className={styles.create__post}>
        <div className={styles.avatar}>
          <img
            src={user?.avatarUrl || "src/shared/icons/person.svg"}
            alt="avatar"
            className={styles.avatar__img}
          />
          <p>{text}</p>
        </div>
        <Button
          type="button"
          content="Создать пост"
          onClick={() => navigate("/posts/create", { replace: true })}
        />
      </div>
      <div className={styles.posts}>
        {posts && posts.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </div>
  );
};
