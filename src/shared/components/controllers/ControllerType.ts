import type { Control, FieldPath } from "react-hook-form";

import type { LoginFormData } from "../../../features/user/ui/LogInForm/LogInForm";
import type { LogupFirstStepFormData } from "../../../features/user/ui/LogUpForm/LogUpFirstStepForm";
import type { LogupSecondStepFormData } from "../../../features/user/ui/LogUpForm/LogUpSecondStepForm";
import type { ProfileEditorFormData } from "../../../pages/profile/ui/ProfilePage/ProfilePage";

export type ControlType =
  | LoginFormData
  | LogupFirstStepFormData
  | LogupSecondStepFormData
  | ProfileEditorFormData;

export type ControllerType<T extends ControlType> = {
  name: FieldPath<T>;
  control: Control<T>;
  placeholder: string;
  description?: string;
};
