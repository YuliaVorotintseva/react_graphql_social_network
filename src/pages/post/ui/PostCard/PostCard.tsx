import { useState, type FC } from "react";

import {
  type PostIdRequest,
  type PostModel,
} from "../../../../shared/types/api-types";
import { IconButton } from "../../../../shared/ui/buttons/icons/icon/IconButton";
import { LinkCopyModal } from "./LinkCopyModal/LinkCopyModal";
import { useUnlikePost } from "../../modal/useUnlikePost";
import { useLikePost } from "../../modal/useLikePost";

import styles from "./PostCard.module.scss";

type PostCardProps = {
  post: PostModel;
};

export const PostCard: FC<PostCardProps> = ({ post }) => {
  const [isOpenCopyLinkModal, setIsOpenCopyLinkModal] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const unlikePost = useUnlikePost();
  const likePost = useLikePost();

  const defaultMediaUrl = "src/shared/icons/img.svg";
  const defaultAvatarUrl = "src/shared/icons/person.svg";

  const svgShareIcon = (
    <svg
      width="20"
      height="22"
      viewBox="0 0 20 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.21721 9.6571C4.83295 8.96691 4.096 8.5 3.25 8.5C2.00736 8.5 1 9.50736 1 10.75C1 11.9926 2.00736 13 3.25 13C4.096 13 4.83295 12.5331 5.21721 11.8429M5.21721 9.6571C5.39737 9.98069 5.5 10.3534 5.5 10.75C5.5 11.1466 5.39737 11.5193 5.21721 11.8429M5.21721 9.6571L14.7828 4.3429M5.21721 11.8429L14.7828 17.1571M14.7828 17.1571C14.6026 17.4807 14.5 17.8534 14.5 18.25C14.5 19.4926 15.5074 20.5 16.75 20.5C17.9926 20.5 19 19.4926 19 18.25C19 17.0074 17.9926 16 16.75 16C15.904 16 15.1671 16.4669 14.7828 17.1571ZM14.7828 4.3429C15.1671 5.03309 15.904 5.5 16.75 5.5C17.9926 5.5 19 4.49264 19 3.25C19 2.00736 17.9926 1 16.75 1C15.5074 1 14.5 2.00736 14.5 3.25C14.5 3.64664 14.6026 4.01931 14.7828 4.3429Z"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const svgEmptyLikeIcon = (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M21 8.5C21 6.01472 18.9013 4 16.3125 4C14.3769 4 12.7153 5.12628 12 6.73342C11.2847 5.12628 9.62312 4 7.6875 4C5.09867 4 3 6.01472 3 8.5C3 15.7206 12 20.5 12 20.5C12 20.5 21 15.7206 21 8.5Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const svgLikeIcon = (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.395 20.9107L11.3884 20.9072L11.3658 20.8949C11.3465 20.8844 11.3189 20.8693 11.2836 20.8496C11.2129 20.8101 11.1112 20.7524 10.983 20.6769C10.7265 20.5261 10.3632 20.3039 9.92855 20.015C9.06074 19.4381 7.90122 18.5901 6.7386 17.5063C4.43781 15.3615 2 12.1751 2 8.25C2 5.32194 4.4636 3 7.4375 3C9.18638 3 10.7523 3.79909 11.75 5.0516C12.7477 3.79909 14.3136 3 16.0625 3C19.0364 3 21.5 5.32194 21.5 8.25C21.5 12.1751 19.0622 15.3615 16.7614 17.5063C15.5988 18.5901 14.4393 19.4381 13.5715 20.015C13.1368 20.3039 12.7735 20.5261 12.517 20.6769C12.3888 20.7524 12.2871 20.8101 12.2164 20.8496C12.1811 20.8693 12.1535 20.8844 12.1342 20.8949L12.1116 20.9072L12.105 20.9107L12.1023 20.9121C11.8823 21.0289 11.6177 21.0289 11.3977 20.9121L11.395 20.9107Z"
        fill="#F03E3E"
      />
    </svg>
  );

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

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
          <span>{formatDate(post.createdAt)}</span>
        </div>
      </div>
      <div className={styles.post_data}>
        <h3>{post.title}</h3>
        <img
          src={post.mediaUrl || defaultMediaUrl}
          alt="media"
          className={styles.media}
        />
        <p
          className={`${styles.description} ${!isDescriptionExpanded && styles["description__collapsed"]}`}
        >
          {post.description}
        </p>
        {!isDescriptionExpanded && post.description.length > 300 && (
          <p
            className={styles["description__read_more"]}
            onClick={() => setIsDescriptionExpanded(true)}
          >
            Читать больше
          </p>
        )}
      </div>
      <div className={styles.card__footer}>
        <IconButton
          svgIcon={post.isLiked ? svgLikeIcon : svgEmptyLikeIcon}
          onClick={async () => handleOnClickLike({ id: post.id })}
        />
        <IconButton svgIcon={svgShareIcon} onClick={handleOnClickShare} />
      </div>
      {isOpenCopyLinkModal && (
        <LinkCopyModal link={post.mediaUrl} onClose={handleOnClickShare} />
      )}
    </div>
  );
};
