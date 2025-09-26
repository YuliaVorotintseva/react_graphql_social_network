import { SkeletonAvatar } from "./SkeletonAvatar";
import { SkeletonText } from "./SkeletonText";
import { SkeletonPostImg } from "./SkeletonPostImg";
import { SkeletonButton } from "./SkeletonButton";

import styles from "./Skeleton.module.scss";

export const SkeletonPost = () => (
  <div className={styles.skeleton__post}>
    <div className={styles.post__header}>
      <SkeletonAvatar />
      <div className={styles.header__info}>
        <SkeletonText width="small" />
        <SkeletonText width="small" />
      </div>
    </div>
    <div className={styles.post__content}>
      <SkeletonText width="large" />
      <SkeletonPostImg />
      <div className={styles.content}>
        <SkeletonText width="large" />
        <SkeletonText width="large" />
        <SkeletonText width="large" />
      </div>
    </div>
    <div className={styles.post__footer}>
      <SkeletonButton />
      <SkeletonButton />
    </div>
  </div>
);
