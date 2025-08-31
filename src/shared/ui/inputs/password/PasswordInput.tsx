import { useState } from "react";
import type { FieldPath } from "react-hook-form";

import type { InputData, InputType } from "../InputType";
import { ShowPasswordButton } from "../../buttons/icons/show/ShowPasswordButton";

import styles from "../Input.module.scss";

export const PasswordInput = <T extends InputData, K extends FieldPath<T>>({
  description,
  placeholder,
  field,
}: InputType<T, K>) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <label className={styles.label}>
      {description}
      <div className={styles.wrap__input}>
        <input
          {...field}
          type={showPassword ? "text" : "password"}
          className={styles.input}
          placeholder={placeholder}
          required
        />
        <ShowPasswordButton
          showPassword={showPassword}
          onClick={() => setShowPassword(!showPassword)}
        />
      </div>
    </label>
  );
};

export default PasswordInput;
