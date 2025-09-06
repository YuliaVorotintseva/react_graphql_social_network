import type {
  ControllerRenderProps,
  FieldError,
  FieldPath,
} from "react-hook-form";

import type { LoginFormData } from "../../../features/user/ui/LogInForm/LogInForm";
import type { LogupFirstStepFormData } from "../../../features/user/ui/LogUpForm/LogUpFirstStepForm";
import type { LogupSecondStepFormData } from "../../../features/user/ui/LogUpForm/LogUpSecondStepForm";
import type { ProfileEditorFormData } from "../../../pages/profile/ui/ProfilePage/ProfilePage";
import type { PostCreatorFormData } from "../../../features/post/ui/PostCreator/PostCreator";
import type { ComponentProps } from "react";

export type InputData =
  | LoginFormData
  | LogupFirstStepFormData
  | LogupSecondStepFormData
  | ProfileEditorFormData
  | PostCreatorFormData;

export interface InputType<
  T extends InputData,
  K extends FieldPath<T> = FieldPath<T>,
> extends ComponentProps<"input"> {
  error: FieldError | undefined;
  isTouched: boolean | undefined;
  description: string;
  placeholder: string;
  field: ControllerRenderProps<T, K>;
}
