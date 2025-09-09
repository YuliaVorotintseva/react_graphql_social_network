import type { ComponentProps } from "react";
import type { FieldError } from "react-hook-form";

export interface InputProps extends ComponentProps<"input"> {
  error: FieldError | undefined;
  isTouched: boolean | undefined;
  description: string;
  placeholder: string;
}
