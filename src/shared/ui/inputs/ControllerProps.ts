import type { Control, FieldPath, FieldValues } from "react-hook-form";

export type ControllerProps<T extends FieldValues> = {
  name: FieldPath<T>;
  control: Control<T>;
  placeholder: string;
  description?: string;
};
