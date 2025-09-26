import type { FC } from "react";

import { CloseIcon } from "../../assets/icons/CloseIcon";
import { IconButton } from "../buttons/icons/icon/IconButton";
import type { AlertProps } from "./AlertProps";
import { CorrectIcon } from "../../assets/icons/CorrectIcon";
import { IncorrectIcon } from "../../assets/icons/IncorrectIcon";

import styles from "./Alert.module.scss";

export const Alert: FC<AlertProps> = ({ text, isSuccess, onClick }) => (
  <div className={styles.alert}>
    <div className={styles.alert__icon}>
      {isSuccess ? <CorrectIcon /> : <IncorrectIcon />}
    </div>
    <p className={styles.alert__text}>{text}</p>
    <IconButton svgIcon={<CloseIcon />} onClick={onClick} />
  </div>
);
