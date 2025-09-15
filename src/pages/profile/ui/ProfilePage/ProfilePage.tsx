import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FormProvider, useForm } from "react-hook-form";

import { AvatarOptions } from "./AvatarOptions/AvatarOptions";
import { GenderType } from "../../../../shared/types/api-types";
import type { ProfileEditorFormData } from "./ProfileEditorFormData";
import { useUpdate } from "../../../../features/user/modal/useUpdate";
import { useAuth } from "../../../../app/contexts/AuthContext/useAuth";
import { EditButton } from "../../../../shared/ui/buttons/edit/EditButton";
import type { EditProfileRequest } from "../../../../shared/types/api-types";
import { EditProfileForm } from "../../../../features/user/ui/EditProfileForm/EditProfileForm";
import { LinkToAnyPage } from "../../../../shared/ui/links/LinkToAnyPage/LinkToAnyPage";
import { Avatar } from "../../../../shared/ui/avatar/Avatar";
import { ROUTES } from "../../../../shared/config/routes";

import styles from "./ProfilePage.module.scss";
import { AvatarOptiosModal } from "./AvatarOptionsModal/AvatarOptionsModal";
import { Alert } from "../../../../shared/ui/alerts/Alert";

export const ProfilePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [updatedError, setUpdatedError] = useState<string | null>(null);
  const [isOpenAttentionModal, setIsOpenAttentionModal] = useState(false);
  const [isShowOptions, setIsShowOptions] = useState(false);
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const [hasTouchedFields, setHasTouchedFields] = useState(false);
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
    handleSubmit,
    reset,
    formState: { touchedFields },
  } = methods;

  useEffect(() => {
    setHasTouchedFields(Object.keys(touchedFields).length > 0);
  }, [touchedFields]);

  const handleResetForm = () => {
    reset(defaultValues);
    setIsOpenAttentionModal(false);
  };

  const handleSaveChanges = () => {
    handleSubmit(onSubmit)();
    setIsOpenAttentionModal(false);
  };

  const onSubmit = async (input: ProfileEditorFormData) => {
    try {
      const updatedUser: EditProfileRequest = {
        ...input,
        email: input.email ? input.email : "",
        avatarUrl: updatedAvatarUrl,
      };
      setUpdatedError(null);
      await update(updatedUser);
      setIsOpenAlert(true);
    } catch (error) {
      console.log(error);
      setUpdatedError("Не удалось обновить данные");
    }
  };

  return (
    <>
      <div className={styles.link__to_main}>
        <LinkToAnyPage
          content="Главная"
          onClick={() => navigate(ROUTES.POSTS, { replace: true })}
        />
      </div>
      <div className={styles.profile}>
        <p className={styles.profile__info}>Мой профиль</p>
        <div className={styles.profile__avatar_desktop}>
          <Avatar avatarUrl={user?.avatarUrl} format="profile" />
          <div className={styles.wrap__edit_btn}>
            <EditButton onClick={() => setIsShowOptions(!isShowOptions)} />
            {isShowOptions && (
              <AvatarOptions setAvatarUrl={setUpdatedAvatarUrl} />
            )}
          </div>
        </div>
        <div className={styles.profile__avatar_mobile}>
          <AvatarOptiosModal
            avatarUrl={user?.avatarUrl || defaultAvatarUrl}
            setUpdatedUrl={setUpdatedAvatarUrl}
          />
        </div>
        <FormProvider {...methods}>
          <EditProfileForm
            onSubmit={onSubmit}
            isOpenAttentionModal={isOpenAttentionModal}
            updatedError={updatedError}
            hasTouchedFields={hasTouchedFields}
            onOpenModal={() => setIsOpenAttentionModal(true)}
            onResetForm={handleResetForm}
            onSaveChanges={handleSaveChanges}
          />
        </FormProvider>
      </div>
      {isOpenAlert && (
        <Alert
          text="Изменения успешно сохранены."
          isSuccess={true}
          onClick={() => setIsOpenAlert(false)}
        />
      )}
    </>
  );
};
