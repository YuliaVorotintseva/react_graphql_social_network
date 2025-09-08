import type { GenderType } from "../../../../shared/types/api-types";

export type ProfileEditorFormData = {
  avatarUrl?: string;
  firstName?: string;
  lastName?: string;
  middleName?: string;
  phone?: string;
  gender?: GenderType;
  email?: string;
  birthDate?: string;
  country?: string;
};
