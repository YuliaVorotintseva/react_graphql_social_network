import { useEffect, useState } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";

import { getIcon } from "../../util/getIcon";
import type { InputProps } from "../../InputType";

import styles from "../../Input.module.scss";

export const Input = <T extends FieldValues, K extends FieldPath<T>>({
  type = "text",
  error,
  isTouched,
  description,
  placeholder,
  field,
}: InputProps<T, K>) => {
  const [isValid, setIsValid] = useState(true);

  useEffect(() => {
    setIsValid(!!error?.message);
  }, [error]);

  return (
    <label className={styles.label}>
      {description}
      <div className={styles.wrap__input}>
        <input
          {...field}
          type={type}
          className={styles.input}
          placeholder={placeholder}
        />
        <div className={styles.input__img}>{isTouched && getIcon(isValid)}</div>
      </div>
      <span className={styles.error__msg}>{isValid && error?.message}</span>
    </label>
  );
};
