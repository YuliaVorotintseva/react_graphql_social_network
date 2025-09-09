import { useEffect, useState, type FC } from "react";

import { ShowPasswordButton } from "../../../buttons/icons/show/ShowPasswordButton";
import type { InputProps } from "../../InputProps";

import styles from "../../Input.module.scss";

export const PasswordInput: FC<InputProps> = ({
  error,
  description,
  placeholder,
  ...field
}) => {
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
