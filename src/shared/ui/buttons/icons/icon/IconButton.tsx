import type { ComponentProps, FC } from "react";

import styles from "../IconButton.module.scss";

interface IconButtonProps extends ComponentProps<"button"> {
  svgUrl: string;
}

export const IconButton: FC<IconButtonProps> = ({
  svgUrl,
  type = "button",
  disabled = false,
  onClick = () => {},
}) => (
  <button
    type={type}
    className={styles.icon__btn}
    disabled={disabled}
    onClick={onClick}
  >
    <img src={svgUrl} alt="btn" />
  </button>
);
