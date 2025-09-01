import { Controller } from "react-hook-form";

import type { ControllerType, ControlType } from "../ControllerType";
import { Input } from "../../../ui/inputs/default/Input";

export const PhoneNumberController = <T extends ControlType>({
  name,
  control,
  placeholder,
  description = "Номер телефона",
}: ControllerType<T>) => (
  <Controller
    name={name}
    control={control}
    rules={{
      required: "Номер телефона обязателен",
      validate: (value) => {
        if (!value) return true;

        if (!/^\+(?:[0-9]●?){6,14}[0-9]$/.test(value)) {
          return "Номер телефона введен неверно";
        }
      },
    }}
    render={({ field, fieldState: { error, isTouched } }) => (
      <Input
        type="tel"
        error={error}
        isTouched={isTouched}
        field={field}
        description={description}
        placeholder={placeholder}
      />
    )}
  />
);
