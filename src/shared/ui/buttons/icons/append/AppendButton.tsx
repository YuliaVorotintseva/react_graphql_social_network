import type { ComponentProps, FC } from "react";

import { AppendIcon } from "../../../../assets/icons/AppendIcon";

import styles from "./AppendButton.module.scss";

export const AppendButton: FC<ComponentProps<"button">> = ({ onClick }) => (
  <button className={styles.append__btn} onClick={onClick}>
    <AppendIcon />
  </button>
);
