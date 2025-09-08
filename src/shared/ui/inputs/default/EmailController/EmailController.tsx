import { Controller, type FieldValues } from "react-hook-form";

import { Input } from "../Input/Input";
import type { ControllerProps } from "../../ControllerProps";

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
      <Input
        type="email"
        error={error}
        isTouched={isTouched}
        description={description}
        placeholder={placeholder}
        field={field}
      />
    )}
  />
);
