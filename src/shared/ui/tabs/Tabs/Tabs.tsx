import type { FC } from "react";

import { useGetClassName } from "../../../hooks/useGetClassName";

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
}) => {
  const getClassName = useGetClassName(styles);

  return (
    <div className={getClassName("tabs__btns")}>
      <button
        className={getClassName("tabs__btn_first")}
        onClick={() => firstOnClick(true)}
      >
        {firstContent}
      </button>
      <button
        className={getClassName("tabs__btn_second")}
        onClick={() => secondOnClick(false)}
      >
        {secondContent}
      </button>
    </div>
  );
};
