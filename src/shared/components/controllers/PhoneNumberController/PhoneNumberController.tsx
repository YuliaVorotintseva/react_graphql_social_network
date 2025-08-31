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
      required: "Phone number is required",
    }}
    render={({ field }) => (
      <Input
        type="tel"
        field={field}
        description={description}
        placeholder={placeholder}
      />
    )}
  />
);
