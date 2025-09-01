import { Controller } from "react-hook-form";

import { Input } from "../../../ui/inputs/default/Input";
import type { ControllerType, ControlType } from "../ControllerType";

export const EmailController = <T extends ControlType>({
  name,
  control,
  placeholder,
  description = "Email",
}: ControllerType<T>) => (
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
