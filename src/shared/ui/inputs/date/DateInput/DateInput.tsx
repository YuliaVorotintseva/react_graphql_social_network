import type { FieldPath } from "react-hook-form";

import type { InputData, InputType } from "../../InputType";

import commonStyles from "../../Input.module.scss";
import dateStyles from "./DateInput.module.scss";

export const DateInput = <T extends InputData, K extends FieldPath<T>>({
  placeholder,
  description,
  field,
}: InputType<T, K>) => (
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
