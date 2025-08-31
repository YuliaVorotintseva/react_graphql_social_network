import { Controller } from "react-hook-form";

import { Input } from "../../../ui/inputs/default/Input";
import type { ControllerType, ControlType } from "../ControllerType";

export const TextController = <T extends ControlType>({
  name,
  control,
  placeholder,
  description = "Введите текст",
}: ControllerType<T>) => (
  <Controller
    name={name}
    control={control}
    rules={{
      required: "Firstname is required",
    }}
    render={({ field }) => (
      <Input
        description={description}
        placeholder={placeholder}
        field={field}
      />
    )}
  />
);
