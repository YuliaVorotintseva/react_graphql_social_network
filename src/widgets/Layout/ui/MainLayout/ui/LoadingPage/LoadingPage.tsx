import styles from "./LoadingPage.module.scss";

import { SkeletonPost } from "../../../../../../shared/ui/skeleton/SkeletonPost";

export const LoadingPage = () => (
  <div className={styles.loading__page}>
    <SkeletonPost />
    <SkeletonPost />
  </div>
);
