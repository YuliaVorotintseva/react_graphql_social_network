import { useState, type FC } from "react";
import { useNavigate } from "react-router-dom";

import { DeleteAttentionModal } from "../DeleteAttentionModal/DeleteAttentionModal";
import { Avatar } from "../../../../../shared/ui/avatar/Avatar";
import { LinkCopyModal } from "../LinkCopyModal/LinkCopyModal";
import { useDeletePost } from "../../../modal/useDeletePost";
import { useUnlikePost } from "../../../modal/useUnlikePost";
import { useLikePost } from "../../../modal/useLikePost";
import { ROUTES } from "../../../../../shared/config/routes";
import { HeaderBtns } from "./HeaderBtns";
import { FooterBtns } from "./FooterBtns";
import type {
  PostIdRequest,
  PostModel,
} from "../../../../../shared/types/api-types";

import styles from "../PostCard.module.scss";
import { Alert } from "../../../../../shared/ui/alerts/Alert";

type PostDataProps = {
  post: PostModel;
  isDescriptionExpanded: boolean;
  onClick: () => void;
  refetch: () => void;
};

export const PostData: FC<PostDataProps> = ({
  post,
  isDescriptionExpanded,
  onClick,
  refetch,
}) => {
  const [isOpenAttentionDeleteModal, setIsOpenAttentionDeleteModal] =
    useState(false);
  const [isOpenCopyLinkModal, setIsOpenCopyLinkModal] = useState(false);
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const deletePost = useDeletePost();
  const unlikePost = useUnlikePost();
  const likePost = useLikePost();
  const navigate = useNavigate();

  const handleOnClickShare = () => setIsOpenCopyLinkModal(!isOpenCopyLinkModal);

  const handleOnClickLike = async (input: PostIdRequest) => {
    try {
      if (post.isLiked) {
        await unlikePost(input);
      } else {
        await likePost(input);
      }
    } catch (error: unknown) {
      console.log(error);
    }
  };

  const handleOnClickDelete = async () => {
    try {
      await deletePost({ id: post.id });
      setIsSuccess(true);
      refetch();
    } catch (error: unknown) {
      console.log(error);
      setIsSuccess(false);
    } finally {
      setIsOpenAttentionDeleteModal(false);
      setIsOpenAlert(true);
    }
  };

  const handleOnClickEdit = () => {
    const state = {
      defaultValues: {
        title: post.title,
        description: post.description,
      },
      defaultMediaUrl: post.mediaUrl,
      title: "Редактирование поста",
    };

    navigate(ROUTES.POSTS_CREATE, {
      replace: true,
      state,
    });
  };

  const handleAlertOnClick = () => setIsOpenAlert(false);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div
      className={`${styles.post__card} ${isDescriptionExpanded && styles["card__modal"]}`}
    >
      <div className={styles.card__header}>
        <div className={styles.user__info}>
          <Avatar avatarUrl={post.author.avatarUrl} format="post" />
          <div className={styles.author__data}>
            <p>{`${post.author.firstName} ${post.author.lastName}`}</p>
            <span>{formatDate(post.createdAt)}</span>
          </div>
        </div>
        <HeaderBtns
          isDescriptionExpanded={isDescriptionExpanded}
          onClose={onClick}
          onShare={handleOnClickShare}
          onEdit={handleOnClickEdit}
          onDelete={() => setIsOpenAttentionDeleteModal(true)}
        />
      </div>
      <div className={styles.post_data}>
        <h3>{post.title}</h3>
        <img src={post.mediaUrl} alt="media" className={styles.media} />
        <p
          className={`${styles.description} ${!isDescriptionExpanded && styles["description__collapsed"]}`}
        >
          {post.description}
        </p>
        {!isDescriptionExpanded && post.description.length > 300 && (
          <p className={styles["description__read_more"]} onClick={onClick}>
            Читать больше
          </p>
        )}
      </div>
      <FooterBtns
        isDescriptionExpanded={isDescriptionExpanded}
        isLiked={post.isLiked}
        onLike={async () => handleOnClickLike({ id: post.id })}
        onShare={handleOnClickShare}
        onEdit={handleOnClickEdit}
        onDelete={() => setIsOpenAttentionDeleteModal(true)}
      />
      {isOpenCopyLinkModal && (
        <LinkCopyModal link={post.mediaUrl} onClose={handleOnClickShare} />
      )}
      {isOpenAttentionDeleteModal && (
        <DeleteAttentionModal
          onClose={() => setIsOpenAttentionDeleteModal(false)}
          onDelete={handleOnClickDelete}
        />
      )}
      {isOpenAlert && isSuccess && (
        <Alert
          text="Пост был удален."
          isSuccess={true}
          onClick={handleAlertOnClick}
        />
      )}
      {isOpenAlert && !isSuccess && (
        <Alert
          text="Не удалось удалить пост."
          isSuccess={false}
          onClick={handleAlertOnClick}
        />
      )}
    </div>
  );
};
