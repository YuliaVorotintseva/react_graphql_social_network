import { useNavigate } from "react-router-dom";

import { useFindMyPostsQuery } from "../../../../shared/types/api-types";
import { Button } from "../../../../shared/ui/buttons/primary/Button";
import { PostCard } from "../PostCard/PostCard";
import { Avatar } from "../../../../shared/ui/avatar/Avatar";
import { EmptyMyPostsPage } from "./EmptyPage/EmptyMyPostsPage";
import { ROUTES } from "../../../../shared/config/routes";
import { AppendButton } from "../../../../shared/ui/buttons/icons/append/AppendButton";
import { LoadingPage } from "../../../../widgets/Layout/ui/MainLayout/ui/LoadingPage/LoadingPage";

import styles from "./MyPostsPage.module.scss";
import { LocalStorageService } from "../../../../shared/services/LocalStorageService";

export const MyPostsPage = () => {
  const navigate = useNavigate();
  const user = JSON.parse(LocalStorageService.getUser() || "");

  const { data, loading, refetch } = useFindMyPostsQuery({
    variables: {
      limit: 10,
    },
  });

  const handleCreatePost = () =>
    navigate(ROUTES.POSTS_CREATE, {
      replace: true,
      state: {
        defaultValues: {
          title: "",
          description: "",
        },
        defaultMediaUrl: "src/shared/images/default_media.svg",
        title: "Создание поста",
      },
    });

  if (loading) {
    return <LoadingPage />;
  }

  return (
    <div className={styles.wrap}>
      {data?.myPosts.data && data.myPosts.data.length > 0 && (
        <div className={styles.create__post}>
          <div className={styles.avatar}>
            <Avatar avatarUrl={user?.avatarUrl} format="header" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
          <div className={styles.create__btn_desktop}>
            <Button
              type="button"
              content="Создать пост"
              onClick={handleCreatePost}
            />
          </div>
          <div className={styles.create__btn_mobile}>
            <AppendButton onClick={handleCreatePost} />
          </div>
        </div>
      )}
      <div className={styles.posts}>
        {data?.myPosts.data && data.myPosts.data.length > 0 ? (
          data.myPosts.data.map((post) => (
            <PostCard key={post.id} post={post} refetch={refetch} />
          ))
        ) : (
          <EmptyMyPostsPage />
        )}
      </div>
    </div>
  );
};
