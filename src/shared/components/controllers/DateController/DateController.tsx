import { Controller } from "react-hook-form";

import type { ControllerType, ControlType } from "../ControllerType";
import { DateInput } from "../../../ui/inputs/date/DateInput";

export const DateController = <T extends ControlType>({
  name,
  control,
  placeholder,
  description = "Выберите дату",
}: ControllerType<T>) => (
  <Controller
    name={name}
    control={control}
    render={({ field, fieldState: { error, isTouched } }) => (
      <DateInput
        field={field}
        error={error}
        isTouched={isTouched}
        placeholder={placeholder}
        description={description}
      />
    )}
  />
);
