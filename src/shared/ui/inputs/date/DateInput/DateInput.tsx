import type { FieldPath, FieldValues } from "react-hook-form";

import type { InputProps } from "../../InputType";

import commonStyles from "../../Input.module.scss";
import dateStyles from "./DateInput.module.scss";

export const DateInput = <T extends FieldValues, K extends FieldPath<T>>({
  placeholder,
  description,
  field,
}: InputProps<T, K>) => (
  <label className={commonStyles.form__label}>
    {description}
    <input
      {...field}
      type="date"
      placeholder={placeholder}
      className={`${commonStyles.input} ${dateStyles.date}`}
    />
  </label>
);
