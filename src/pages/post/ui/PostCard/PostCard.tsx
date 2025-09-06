import { useState, type FC } from "react";

import { IconButton } from "../../../../shared/ui/buttons/icons/icon/IconButton";
import { LinkCopyModal } from "./LinkCopyModal/LinkCopyModal";
import { type PostModel } from "../../../../shared/types/api-types";

import styles from "./PostCard.module.scss";

type PostCardProps = {
  post: PostModel;
};

export const PostCard: FC<PostCardProps> = ({ post }) => {
  const [isOpenCopyLinkModal, setIsOpenCopyLinkModal] = useState(false);

  const defaultMediaUrl = "src/shared/icons/img.svg";
  const defaultAvatarUrl = "src/shared/icons/person.svg";

  const handleOnClick = () => setIsOpenCopyLinkModal(!isOpenCopyLinkModal);

  return (
    <div className={styles.post__card}>
      <div className={styles.card__header}>
        <img
          src={post.author.avatarUrl || defaultAvatarUrl}
          alt="avatar"
          className={styles.avatar}
        />
        <div className={styles.author__data}>
          <p>{`${post.author.firstName} ${post.author.lastName}`}</p>
          <span>{post.createdAt}</span>
        </div>
      </div>
      <div className={styles.post_data}>
        <h3>{post.title}</h3>
        <img
          src={post.mediaUrl || defaultMediaUrl}
          alt="media"
          className={styles.media}
        />
        <p>{post.description}</p>
      </div>
      <div className={styles.card__footer}>
        <IconButton
          svgUrl="src/shared/icons/share.svg"
          onClick={handleOnClick}
        />
      </div>
      {isOpenCopyLinkModal && (
        <LinkCopyModal link={post.mediaUrl} onClose={handleOnClick} />
      )}
    </div>
  );
};
