import { Controller, type FieldValues } from "react-hook-form";

import { Input } from "../Input/Input";
import type { ControllerProps } from "../../ControllerProps";

export const TextController = <T extends FieldValues>({
  name,
  control,
  placeholder,
  description = "Введите текст",
}: ControllerProps<T>) => (
  <Controller
    name={name}
    control={control}
    rules={{
      required: "Firstname is required",
    }}
    render={({ field, fieldState: { error, isTouched } }) => (
      <Input
        error={error}
        isTouched={isTouched}
        description={description}
        placeholder={placeholder}
        field={field}
      />
    )}
  />
);
