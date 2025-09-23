import { Controller, type FieldValues } from "react-hook-form";

import type { ControllerProps } from "../../ControllerProps";
import { InputWrapper } from "../../inputWrapper/InputWrapper";

export const EmailController = <T extends FieldValues>({
  name,
  control,
  placeholder,
  description = "Email",
}: ControllerProps<T>) => (
  <Controller
    name={name}
    control={control}
    rules={{
      required: "Адрес электронной почты обязателен",
      pattern: {
        value: /^\S+@[a-z]+\.[a-z]{2,}$/i,
        message: "Неверный формат email",
      },
    }}
    render={({ field, fieldState: { error, isTouched } }) => (
      <InputWrapper
        type="email"
        error={error?.message}
        istouched={isTouched ? "true" : "false"}
        description={description}
        placeholder={placeholder}
        {...field}
      />
    )}
  />
);
