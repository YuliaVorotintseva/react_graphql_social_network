import { Controller, type FieldValues } from "react-hook-form";

import type { ControllerProps } from "../../ControllerProps";
import { InputWrapper } from "../../inputWrapper/InputWrapper";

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
      <InputWrapper
        error={error?.message}
        istouched={isTouched ? "true" : "false"}
        description={description}
        placeholder={placeholder}
        {...field}
      />
    )}
  />
);
