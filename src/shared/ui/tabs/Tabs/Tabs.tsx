import type { FC } from "react";

import styles from "./Tabs.module.scss";

export type TabsProps = {
  firstContent: string;
  secondContent: string;
  firstOnClick: (setIs: boolean) => void;
  secondOnClick: (setIs: boolean) => void;
};

export const Tabs: FC<TabsProps> = ({
  firstContent,
  secondContent,
  firstOnClick,
  secondOnClick,
}) => (
  <div className={styles.tabs__btns}>
    <button
      className={styles.tabs__btn_first}
      onClick={() => firstOnClick(true)}
    >
      {firstContent}
    </button>
    <button
      className={styles.tabs__btn_second}
      onClick={() => secondOnClick(false)}
    >
      {secondContent}
    </button>
  </div>
);
