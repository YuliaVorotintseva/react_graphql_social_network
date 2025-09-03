import { useEffect, useState } from "react";
import type { FieldPath } from "react-hook-form";

import type { InputData, InputType } from "../InputType";
import { getIcon } from "../util/getIcon";

import styles from "../Input.module.scss";
import { useGetClassName } from "../../../hooks/useGetClassName";

export const Input = <T extends InputData, K extends FieldPath<T>>({
  type = "text",
  error,
  isTouched,
  description,
  placeholder,
  field,
}: InputType<T, K>) => {
  const [isValid, setIsValid] = useState(true);
  const getClassName = useGetClassName(styles);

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
          className={getClassName("input")}
          placeholder={placeholder}
        />
        <div className={styles.input__img}>{isTouched && getIcon(isValid)}</div>
      </div>
      <span className={styles.error__msg}>{isValid && error?.message}</span>
    </label>
  );
};
