import { Controller, type FieldValues } from "react-hook-form";

import { Input } from "../Input/Input";
import type { ControllerProps } from "../../ControllerProps";

export const PhoneNumberController = <T extends FieldValues>({
  name,
  control,
  placeholder,
  description = "Номер телефона",
}: ControllerProps<T>) => (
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
