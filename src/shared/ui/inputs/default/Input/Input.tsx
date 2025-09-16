import type { FC } from "react";

import { getIcon } from "../../util/getIcon";
import type { InputProps } from "../../InputProps";

import styles from "../../Input.module.scss";

export const Input: FC<InputProps> = ({
  type = "text",
  error,
  isTouched,
  description,
  placeholder,
  ...field
}) => (
  <label className={styles.label}>
    {description}
    <div className={styles.wrap__input}>
      <input
        {...field}
        type={type}
        className={styles.input}
        placeholder={placeholder}
      />
      <div className={styles.input__img}>{isTouched && getIcon(!!error)}</div>
    </div>
    <span className={styles.error__msg}>{error}</span>
  </label>
);
