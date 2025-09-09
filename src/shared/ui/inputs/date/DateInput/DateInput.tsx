import type { FC } from "react";

import type { InputProps } from "../../InputProps";

import commonStyles from "../../Input.module.scss";
import dateStyles from "./DateInput.module.scss";

export const DateInput: FC<InputProps> = ({
  placeholder,
  description,
  ...field
}) => (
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
