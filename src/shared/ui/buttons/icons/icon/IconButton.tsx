import type { ComponentProps, FC, ReactNode } from "react";

import styles from "../IconButton.module.scss";

interface IconButtonProps extends ComponentProps<"button"> {
  svgIcon: ReactNode;
}

export const IconButton: FC<IconButtonProps> = ({
  svgIcon,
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
    {svgIcon}
  </button>
);
