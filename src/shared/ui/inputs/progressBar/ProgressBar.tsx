import type { FC } from "react";

import styles from "./ProgressBar.module.scss";

type ProgressBarProps = {
  progress: number;
};

export const ProgressBar: FC<ProgressBarProps> = ({ progress }) => (
  <div className={styles.progress__bar}>
    <p>{progress}%</p>
    <div className={styles.progress__cell}>
      <div
        className={styles.progress__indicator}
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  </div>
);
