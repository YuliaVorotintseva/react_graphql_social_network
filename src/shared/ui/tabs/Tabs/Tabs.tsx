import type { FC } from "react";

import styles from "./Tabs.module.scss";

export type TabsProps = {
  firstContent: string;
  secondContent: string;
  firstOnClick: (setIs: boolean) => void;
  secondOnClick: (setIs: boolean) => void;
  activeTab: 0 | 1;
};

export const Tabs: FC<TabsProps> = ({
  firstContent,
  secondContent,
  firstOnClick,
  secondOnClick,
  activeTab,
}) => (
  <div className={styles.tabs__btns}>
    <button
      className={
        activeTab === 0
          ? `${styles.tabs__btn_first} ${styles.active}`
          : styles.tabs__btn_first
      }
      onClick={() => firstOnClick(true)}
    >
      {firstContent}
    </button>
    <button
      className={
        activeTab === 1
          ? `${styles.tabs__btn_second} ${styles.active}`
          : styles.tabs__btn_second
      }
      onClick={() => secondOnClick(false)}
    >
      {secondContent}
    </button>
  </div>
);
