import type { FC } from "react";
import type { ControllerRenderProps } from "react-hook-form";

import type { GenderType } from "../../../types/api-types";

import styles from "./RadioButton.module.scss";

export type RadioButtonProps = {
  id: string;
  value: GenderType;
  field: ControllerRenderProps;
  content: string;
};

export const RadioButton: FC<RadioButtonProps> = ({
  id,
  value,
  field,
  content,
}) => (
  <label htmlFor={id} className={styles.label__radio}>
    <input
      type="radio"
      id={id}
      value={value}
      checked={field.value === value}
      onChange={(event) => field.onChange(event.target.value)}
      className={styles.radio__btn}
    />
    {content}
  </label>
);
