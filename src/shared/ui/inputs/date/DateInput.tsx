import type { FieldPath } from "react-hook-form";

import type { InputData, InputType } from "../InputType";

import commonStyles from "../Input.module.scss";
import dateStyles from "./DateInput.module.scss";
import { useGetClassName } from "../../../hooks/useGetClassName";

export const DateInput = <T extends InputData, K extends FieldPath<T>>({
  placeholder,
  description,
  field,
}: InputType<T, K>) => {
  const getClassName = useGetClassName(commonStyles);

  return (
    <label className={commonStyles.form__label}>
      {description}
      <input
        {...field}
        type="date"
        placeholder={placeholder}
        className={`${getClassName("input")} ${dateStyles.date}`}
      />
    </label>
  );
};
