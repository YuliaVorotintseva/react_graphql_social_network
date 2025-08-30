import type { FC } from "react";

import styles from "./FlatButton.module.scss";

export type FlatButtonProps = {
  type?: "submit" | "reset" | "button" | undefined;
  content: string;
  disabled?: boolean;
  onClick?: () => void;
};

export const FlatButton: FC<FlatButtonProps> = ({
  type = "submit",
  content,
  disabled = false,
  onClick = () => {},
}) => (
  <button
    type={type}
    className={styles.flat__btn}
    disabled={disabled}
    onClick={onClick}
  >
    {content}
  </button>
);
