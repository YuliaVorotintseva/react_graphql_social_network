import type { ComponentProps } from "react";

export interface InputProps extends ComponentProps<"input"> {
  error: string | undefined;
  isTouched: boolean | undefined;
  description: string;
  placeholder: string;
}
