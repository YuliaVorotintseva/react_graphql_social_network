import { Controller, type FieldValues } from "react-hook-form";

import type { ControllerProps } from "../../ControllerProps";
import { InputWrapper } from "../../inputWrapper/InputWrapper";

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
      <InputWrapper
        {...field}
        type="tel"
        error={error?.message}
        istouched={isTouched ? "true" : "false"}
        description={description}
        placeholder={placeholder}
      />
    )}
  />
);
