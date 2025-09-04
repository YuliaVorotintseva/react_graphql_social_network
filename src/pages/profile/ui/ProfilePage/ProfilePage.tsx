import { useState } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";

import { PhoneNumberController } from "../../../../shared/components/controllers/PhoneNumberController/PhoneNumberController";
import { DateController } from "../../../../shared/components/controllers/DateController/DateController";
import { EmailController } from "../../../../shared/components/controllers/EmailController/EmailController";
import { TextController } from "../../../../shared/components/controllers/TextController/TextController";
import { Button } from "../../../../shared/ui/buttons/primary/Button";
import { EditButton } from "../../../../shared/ui/buttons/edit/EditButton";
import { RadioButton } from "../../../../shared/ui/buttons/radio/RadioButton";
import type { EditProfileRequest } from "../../../../shared/types/api-types";
import { CloseAttentionModal } from "../../../../shared/ui/modals/CloseAttentionModal/CloseAttentionModal";
import { AvatarOptions } from "./AvatarOptions/AvatarOptions";
import { GenderType } from "../../../../shared/types/api-types";
import { useUpdate } from "../../../../features/user/api/useUpdate";
import { useAuth } from "../../../../app/contexts/AuthContext/useAuth";

import styles from "./ProfilePage.module.scss";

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

export const ProfilePage = () => {
  const { user } = useAuth();
  const [isShowOptions, setIsShowOptions] = useState(false);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [isOpenAttentionModal, setIsOpenAttentionModal] = useState(false);
  const [updatedAvatarUrl, setUpdatedAvatarUrl] = useState<
    string | null | undefined
  >(user?.avatarUrl);
  const update = useUpdate();
  const defaultAvatarUrl = "http://localhost:5173/src/shared/icons/person.svg";

  const defaultValues: ProfileEditorFormData = {
    avatarUrl: user?.avatarUrl || defaultAvatarUrl,
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    middleName: user?.middleName || "",
    phone: user?.phone || "",
    gender:
      user && user.gender
        ? GenderType[
            Object.keys(GenderType).find(
              (key) =>
                GenderType[key as keyof typeof GenderType] === user.gender,
            ) as keyof typeof GenderType
          ]
        : GenderType.Female,
    email: user?.email,
    birthDate: user?.birthDate || "",
    country: user?.country || "",
  };

  const methods = useForm<ProfileEditorFormData>({
    defaultValues,
    mode: "onChange",
  });
  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = methods;

  const handleResetForm = () => {
    reset(defaultValues);
    setIsOpenAttentionModal(false);
  };

  const handleSaveChanges = () => {
    handleSubmit(onSubmit)();
    setIsOpenAttentionModal(false);
  };

  const handleOnClick = () => setIsShowOptions(!isShowOptions);

  const onSubmit = async (input: ProfileEditorFormData) => {
    try {
      const updatedUser: EditProfileRequest = {
        ...input,
        email: input.email ? input.email : "",
        avatarUrl: updatedAvatarUrl,
      };
      setUpdateError(null);
      await update(updatedUser);
    } catch (error) {
      console.log(error);
      setUpdateError("Не удалось обновить данные");
    }
  };

  return (
    <div className={styles.profile}>
      <p className={styles.profile__info}>Мой профиль</p>
      <div className={styles.profile__avatar}>
        <img
          src={user?.avatarUrl || "src/shared/icons/person.svg"}
          alt="avatar"
          className={styles.avatar__img}
        />
        <div className={styles.wrap__edit_btn}>
          <EditButton onClick={handleOnClick} />
          {isShowOptions && (
            <AvatarOptions setAvatarUrl={setUpdatedAvatarUrl} />
          )}
        </div>
      </div>
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className={styles.profile__form}
        >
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
          {updateError && (
            <span className={styles.form__error_msg}>{updateError}</span>
          )}
          <div className={styles.edit__profile_btns}>
            <Button
              type="button"
              content="Отменить"
              isPrimary={false}
              disabled={!isDirty}
              onClick={() => setIsOpenAttentionModal(true)}
            />
            <Button content="Сохранить" disabled={!isDirty} />
          </div>
          {isOpenAttentionModal && (
            <CloseAttentionModal
              onReset={handleResetForm}
              onSave={handleSaveChanges}
            />
          )}
        </form>
      </FormProvider>
    </div>
  );
};
