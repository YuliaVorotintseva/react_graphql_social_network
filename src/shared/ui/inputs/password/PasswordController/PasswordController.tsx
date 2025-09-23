import { Controller, type FieldValues } from "react-hook-form";

import { PasswordInput } from "../PasswordInput/PasswordInput";
import type { ControllerProps } from "../../ControllerProps";

export const PasswordController = <T extends FieldValues>({
  name,
  control,
  placeholder,
  description = "Пароль",
}: ControllerProps<T>) => (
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
        error={error?.message}
        istouched={isTouched ? "true" : "false"}
        description={description}
        placeholder={placeholder}
        {...field}
      />
    )}
  />
);
