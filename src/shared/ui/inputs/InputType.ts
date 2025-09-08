import type { ComponentProps } from "react";
import type {
  ControllerRenderProps,
  FieldError,
  FieldPath,
  FieldValues,
} from "react-hook-form";

export interface InputProps<
  T extends FieldValues,
  K extends FieldPath<T> = FieldPath<T>,
> extends ComponentProps<"input"> {
  error: FieldError | undefined;
  isTouched: boolean | undefined;
  description: string;
  placeholder: string;
  field: ControllerRenderProps<T, K>;
}
