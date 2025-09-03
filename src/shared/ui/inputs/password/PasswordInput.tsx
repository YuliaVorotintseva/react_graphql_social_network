import { useEffect, useState } from "react";
import type { FieldPath } from "react-hook-form";

import type { InputData, InputType } from "../InputType";
import { ShowPasswordButton } from "../../buttons/icons/show/ShowPasswordButton";

import styles from "../Input.module.scss";
import { useGetClassName } from "../../../hooks/useGetClassName";

export const PasswordInput = <T extends InputData, K extends FieldPath<T>>({
  field,
  error,
  description,
  placeholder,
}: InputType<T, K>) => {
  const [showPassword, setShowPassword] = useState(false);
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
          type={showPassword ? "text" : "password"}
          className={getClassName("input")}
          placeholder={placeholder}
        />
        <ShowPasswordButton
          isError={!!error}
          showPassword={showPassword}
          onClick={() => setShowPassword(!showPassword)}
        />
      </div>
      <span className={styles.error__msg}>{isValid && error?.message}</span>
    </label>
  );
};

export default PasswordInput;
