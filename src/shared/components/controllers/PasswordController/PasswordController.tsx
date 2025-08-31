import { Controller } from "react-hook-form";

import type { ControllerType, ControlType } from "../ControllerType";
import PasswordInput from "../../../ui/inputs/password/PasswordInput";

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
      required: "Password is required",
      minLength: 4,
    }}
    render={({ field }) => (
      <PasswordInput
        description={description}
        placeholder={placeholder}
        field={field}
      />
    )}
  />
);
