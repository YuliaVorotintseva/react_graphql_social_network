import { useEffect, useState } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";

import { ShowPasswordButton } from "../../../buttons/icons/show/ShowPasswordButton";
import type { InputProps } from "../../InputType";

import styles from "../../Input.module.scss";

export const PasswordInput = <T extends FieldValues, K extends FieldPath<T>>({
  field,
  error,
  description,
  placeholder,
}: InputProps<T, K>) => {
  const [showPassword, setShowPassword] = useState(false);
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
          type={showPassword ? "text" : "password"}
          className={styles.input}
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
