import { Controller, type FieldValues } from "react-hook-form";

import { DateInput } from "../DateInput/DateInput";
import type { ControllerProps } from "../../ControllerProps";

export const DateController = <T extends FieldValues>({
  name,
  control,
  placeholder,
  description = "Выберите дату",
}: ControllerProps<T>) => (
  <Controller
    name={name}
    control={control}
    render={({ field, fieldState: { error, isTouched } }) => (
      <DateInput
        {...field}
        value={field.value}
        error={error?.message}
        istouched={isTouched ? "true" : "false"}
        placeholder={placeholder}
        description={description}
      />
    )}
  />
);
