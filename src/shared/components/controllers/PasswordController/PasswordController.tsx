import { Controller } from "react-hook-form";

import type { ControllerType, ControlType } from "../ControllerType";
import { PasswordInput } from "../../../ui/inputs/password/PasswordInput";

export const PasswordController = <T extends ControlType>({
  name,
  control,
  placeholder,
  description = "Пароль",
}: ControllerType<T>) => (
  <Controller
    name={name}
    control={control}
    rules={{
      required: "Пароль обязателен",
      validate: (value) => {
        if (!value || value.trim() === "") {
          return true;
        }

        if (value.length < 6) {
          return "Пароль должен содержать минимум 6 символов";
        }

        if (!/[A-Z]/.test(value)) {
          return "Пароль должен содержать заглавную букву";
        }

        if (!/[0-9]/.test(value)) {
          return "Пароль должен содержать цифру";
        }

        if (!/[~!?@#$%^&*\-(){}><|"'.,:;]/.test(value)) {
          return "Пароль должен содержать минимум один из следующих символов: ~!?@#$%^&*_-+()[]{}></|\"'.,:;";
        }
      },
    }}
    render={({ field, fieldState: { error, isTouched } }) => (
      <PasswordInput
        error={error}
        isTouched={isTouched}
        description={description}
        placeholder={placeholder}
        field={field}
      />
    )}
  />
);
