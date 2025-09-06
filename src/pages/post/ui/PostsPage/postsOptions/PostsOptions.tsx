import type { FC } from "react";
import styles from "./PostsOptions.module.scss";

type PostsOptionsProps = {
  onClickNewPosts: () => void;
  onClickBestPosts: () => void;
};

export const PostsOptions: FC<PostsOptionsProps> = ({
  onClickNewPosts,
  onClickBestPosts,
}) => {
  return (
    <div className={styles.wrap__options}>
      <button
        className={`${styles.options__btn} ${styles.new__posts}`}
        onClick={onClickNewPosts}
      >
        Новое
      </button>
      <button
        className={`${styles.options__btn} ${styles.best__posts}`}
        onClick={onClickBestPosts}
      >
        Лучшее
      </button>
    </div>
  );
};
