import type { ComponentProps, FC } from "react";

import { EditIcon } from "../../../assets/icons/EditIcon";

import styles from "./EditButton.module.scss";

export const EditButton: FC<ComponentProps<"button">> = ({
  type = "button",
  disabled = false,
  onClick = () => {},
}) => (
  <button
    type={type}
    className={styles.edit__btn}
    disabled={disabled}
    onClick={onClick}
  >
    <EditIcon />
  </button>
);
