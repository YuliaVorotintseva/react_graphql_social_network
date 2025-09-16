import { type FC } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { TextController } from "../../../../shared/ui/inputs/default/TextController/TextController";
import { DateController } from "../../../../shared/ui/inputs/date/DateController/DateController";
import { RadioButton } from "../../../../shared/ui/buttons/radio/RadioButton";
import { EmailController } from "../../../../shared/ui/inputs/default/EmailController/EmailController";
import { PhoneNumberController } from "../../../../shared/ui/inputs/default/PhoneNumberController/PhoneNumberController";
import type { ProfileEditorFormData } from "../../../../pages/profile/ui/ProfilePage/ProfileEditorFormData";
import { Button } from "../../../../shared/ui/buttons/primary/Button";
import { GenderType } from "../../../../shared/types/api-types";
import { CloseAttentionModal } from "../../../../shared/ui/modals/CloseAttentionModal/CloseAttentionModal";

import styles from "./EditProfileForm.module.scss";

type EditProfileFormProps = {
  onResetForm: () => void;
  onSaveChanges: () => void;
  onOpenModal: () => void;
  onSubmit: (input: ProfileEditorFormData) => void;
  isOpenAttentionModal: boolean;
  updatedError: string | null;
  hasTouchedFields: boolean;
  isLoading: boolean;
};

export const EditProfileForm: FC<EditProfileFormProps> = ({
  onSubmit,
  isOpenAttentionModal,
  updatedError,
  hasTouchedFields,
  onResetForm,
  onSaveChanges,
  onOpenModal,
  isLoading,
}) => {
  const { control, handleSubmit } = useFormContext<ProfileEditorFormData>();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.profile__form}>
      <TextController
        name="firstName"
        control={control}
        description="Имя"
        placeholder="Write your firstname here"
      />
      <TextController
        name="lastName"
        control={control}
        description="Фамилия"
        placeholder="Write your lastname here"
      />
      <TextController
        name="middleName"
        control={control}
        description="Отчество"
        placeholder="Write your middlename here"
      />
      <DateController
        name="birthDate"
        control={control}
        placeholder="01.01.1970"
        description="Дата рождения"
      />
      <Controller
        name="gender"
        control={control}
        render={({ field }) => (
          <>
            <p>Выберите пол</p>
            <div className={styles.form__select_gender}>
              <RadioButton
                id="male"
                value={GenderType.Male}
                content="Мужской"
                field={field}
              />
              <RadioButton
                id="female"
                value={GenderType.Female}
                content="Женский"
                field={field}
              />
            </div>
          </>
        )}
      />
      <EmailController
        name="email"
        control={control}
        placeholder="Write your email here"
      />
      <PhoneNumberController
        name="phone"
        control={control}
        placeholder="+71234567890"
      />
      <TextController
        name="country"
        control={control}
        description="Страна"
        placeholder="Write your country here"
      />
      {updatedError && <span className="error">{updatedError}</span>}
      <div className={styles.edit__profile_btns}>
        <Button
          type="button"
          content="Отменить"
          variant="secondary"
          disabled={!hasTouchedFields}
          onClick={onOpenModal}
        />
        <Button
          content="Сохранить"
          isLoading={isLoading}
          disabled={!hasTouchedFields}
        />
      </div>
      {isOpenAttentionModal && (
        <CloseAttentionModal onReset={onResetForm} onSave={onSaveChanges} />
      )}
    </form>
  );
};
