import type { FC } from "react";

import styles from "./Skeleton.module.scss";

type SkeletonTextProps = {
  width: string;
};

export const SkeletonText: FC<SkeletonTextProps> = ({ width }) => (
  <div className={`${styles.skeleton__text} ${styles[width]}`}></div>
);
