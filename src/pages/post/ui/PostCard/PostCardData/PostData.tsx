import { useState, type FC } from "react";
import { useNavigate } from "react-router-dom";

import type {
  PostIdRequest,
  PostModel,
} from "../../../../../shared/types/api-types";
import { IconButton } from "../../../../../shared/ui/buttons/icons/icon/IconButton";
import { LinkCopyModal } from "../LinkCopyModal/LinkCopyModal";
import { useDeletePost } from "../../../modal/useDeletePost";
import { useUnlikePost } from "../../../modal/useUnlikePost";
import { useLikePost } from "../../../modal/useLikePost";
import { CloseIcon } from "../../../../../shared/assets/icons/CloseIcon";
import { ShareIcon } from "../../../../../shared/assets/icons/ShareIcon";
import { DeleteIcon } from "../../../../../shared/assets/icons/DeleteIcon";
import { EditIcon } from "../../../../../shared/assets/icons/EditIcon";
import { LikeIcon } from "../../../../../shared/assets/icons/LikeIcon";
import { EmptyLikeIcon } from "../../../../../shared/assets/icons/EmptyLikeIcon";

import styles from "../PostCard.module.scss";
import { DeleteAttentionModal } from "../DeleteAttentionModal/DeleteAttentionModal";

type PostDataProps = {
  post: PostModel;
  isDescriptionExpanded: boolean;
  onClick: () => void;
};

export const PostData: FC<PostDataProps> = ({
  post,
  isDescriptionExpanded,
  onClick,
}) => {
  const [isOpenAttentionDeleteModal, setIsOpenAttentionDeleteModal] =
    useState(false);
  const [isOpenCopyLinkModal, setIsOpenCopyLinkModal] = useState(false);
  const deletePost = useDeletePost();
  const unlikePost = useUnlikePost();
  const likePost = useLikePost();
  const navigate = useNavigate();
  const path = window.location.pathname;

  const handleOnClickShare = () => setIsOpenCopyLinkModal(!isOpenCopyLinkModal);

  const handleOnClickLike = async (input: PostIdRequest) => {
    try {
      if (post.isLiked) {
        await unlikePost(input);
      } else {
        await likePost(input);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleOnClickDelete = async () => {
    try {
      await deletePost({ id: post.id });
    } catch (error) {
      console.log(error);
    }
  };

  const handleOnClickEdit = () => navigate("/posts/edit", { replace: true });

  const getHeaderBtns = () => {
    if (isDescriptionExpanded) {
      return (
        <div className={styles.header__btns}>
          <IconButton svgIcon={<CloseIcon />} onClick={onClick} />
        </div>
      );
    } else if (path === "/myposts") {
      return (
        <div className={styles.header__btns}>
          <IconButton svgIcon={<ShareIcon />} onClick={handleOnClickShare} />
          <IconButton
            svgIcon={<DeleteIcon />}
            onClick={() =>
              setIsOpenAttentionDeleteModal(!isOpenAttentionDeleteModal)
            }
          />
          <IconButton svgIcon={<EditIcon />} onClick={handleOnClickEdit} />
        </div>
      );
    }
  };

  const getFooterBtns = () => {
    if (path === "/myposts" && isDescriptionExpanded) {
      return (
        <div className={styles.card__footer}>
          <IconButton svgIcon={<ShareIcon />} onClick={handleOnClickShare} />
          <IconButton
            svgIcon={<DeleteIcon />}
            onClick={() =>
              setIsOpenAttentionDeleteModal(!isOpenAttentionDeleteModal)
            }
          />
          <IconButton svgIcon={<EditIcon />} onClick={handleOnClickEdit} />
        </div>
      );
    }
    if (path === "/posts") {
      return (
        <div className={styles.card__footer}>
          <IconButton
            svgIcon={post.isLiked ? <LikeIcon /> : <EmptyLikeIcon />}
            onClick={async () => handleOnClickLike({ id: post.id })}
          />
          <IconButton svgIcon={<ShareIcon />} onClick={handleOnClickShare} />
        </div>
      );
    }
  };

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
          <img
            src={
              post.author.avatarUrl || "src/shared/images/default_avatar.svg"
            }
            alt="avatar"
            className={styles.avatar}
          />
          <div className={styles.author__data}>
            <p>{`${post.author.firstName} ${post.author.lastName}`}</p>
            <span>{formatDate(post.createdAt)}</span>
          </div>
        </div>
        {getHeaderBtns()}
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
      {getFooterBtns()}
      {isOpenCopyLinkModal && (
        <LinkCopyModal link={post.mediaUrl} onClose={handleOnClickShare} />
      )}
      {isOpenAttentionDeleteModal && (
        <DeleteAttentionModal
          onClose={() => setIsOpenAttentionDeleteModal(false)}
          onDelete={handleOnClickDelete}
        />
      )}
    </div>
  );
};
