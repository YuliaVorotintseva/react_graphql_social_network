import type { ComponentProps } from "react";

export interface InputProps extends ComponentProps<"input"> {
  error: string | undefined;
  istouched: string;
  description: string;
  placeholder: string;
}
