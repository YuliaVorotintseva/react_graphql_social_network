import { useState, type FC } from "react";

import { type PostModel } from "../../../../shared/types/api-types";
import { PostData } from "./PostCardData/PostData";

import styles from "./PostCard.module.scss";

type PostCardProps = {
  post: PostModel;
  refetch: () => void;
};

export const PostCard: FC<PostCardProps> = ({ post, refetch }) => {
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  const handleOnClick = () =>
    setIsDescriptionExpanded((prevState) => !prevState);

  const data = (
    <PostData
      post={post}
      onClick={handleOnClick}
      refetch={refetch}
      isDescriptionExpanded={isDescriptionExpanded}
    />
  );

  return (
    <>
      {isDescriptionExpanded ? (
        <div className={styles.overlay}>{data}</div>
      ) : (
        data
      )}
    </>
  );
};
