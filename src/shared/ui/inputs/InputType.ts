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

export type InputData =
  | LoginFormData
  | LogupFirstStepFormData
  | LogupSecondStepFormData
  | ProfileEditorFormData
  | PostCreatorFormData;

export type InputType<
  T extends InputData,
  K extends FieldPath<T> = FieldPath<T>,
> = {
  type?: string;
  error: FieldError | undefined;
  isTouched: boolean | undefined;
  description: string;
  placeholder: string;
  field: ControllerRenderProps<T, K>;
};
