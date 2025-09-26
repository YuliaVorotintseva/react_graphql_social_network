import type { FieldValues, UseControllerProps } from "react-hook-form";

export type ControllerProps<T extends FieldValues> = UseControllerProps<T> & {
  placeholder: string;
  description?: string;
};
