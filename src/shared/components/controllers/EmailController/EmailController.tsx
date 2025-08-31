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
      required: "Email is required",
      pattern: {
        value: /^\S+@\S+$/i,
        message: "Invalid email address",
      },
    }}
    render={({ field }) => (
      <Input
        type="email"
        description={description}
        placeholder={placeholder}
        field={field}
      />
    )}
  />
);
