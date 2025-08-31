import type { FieldPath } from "react-hook-form";

import type { InputData, InputType } from "../InputType";

import styles from "../Input.module.scss";

export const Input = <T extends InputData, K extends FieldPath<T>>({
  type = "text",
  description,
  placeholder,
  field,
}: InputType<T, K>) => (
  <label className={styles.label}>
    {description}
    <input
      {...field}
      type={type}
      className={styles.input}
      placeholder={placeholder}
    />
  </label>
);
