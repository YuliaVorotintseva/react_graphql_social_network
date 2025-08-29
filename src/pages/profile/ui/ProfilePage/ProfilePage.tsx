import { useState } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";

import { useAuth } from "../../../../app/contexts/AuthContext/useAuth";
import { CloseAttentionModal } from "./CloseAttentionModal/CloseAttentionModal";
import { GenderType } from "../../../../shared/types/api-types";
import { useUpdate } from "../../../../features/user/api/useUpdate";
import type { EditProfileRequest } from "../../../../shared/types/api-types";

import styles from "./ProfilePage.module.scss";

type ProfileEditorFormData = {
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
  const [isOpenAttentionModal, setIsOpenAttentionModal] = useState(false);
  const { user } = useAuth();
  const update = useUpdate();

  const defaultValues: ProfileEditorFormData = {
    avatarUrl: user?.avatarUrl || "public/person.svg",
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
    email: user?.email || "",
    birthDate: user?.birthDate || "",
    country: user?.country || "",
  };

  const methods = useForm<ProfileEditorFormData>({ defaultValues });
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = methods;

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
      await update(input as EditProfileRequest);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={styles.profile}>
      <p className={styles.profile__info}>Мой профиль</p>
      <div className={styles.profile__avatar}>
        <img
          src={user?.avatarUrl || "public/person.svg"}
          alt="avatar"
          className={styles.avatar__img}
        />
        <button className={styles.avatar__edit_btn}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.0514 4.36389L15.4576 2.95765C16.0678 2.34745 17.0572 2.34745 17.6674 2.95765C18.2775 3.56784 18.2775 4.55716 17.6674 5.16735L8.81849 14.0162C8.37792 14.4568 7.83453 14.7806 7.23741 14.9585L5 15.625L5.66648 13.3876C5.84435 12.7905 6.1682 12.2471 6.60877 11.8065L14.0514 4.36389ZM14.0514 4.36389L16.25 6.56249M15 12.2917V16.25C15 17.2855 14.1605 18.125 13.125 18.125H4.375C3.33947 18.125 2.5 17.2855 2.5 16.25V7.49999C2.5 6.46446 3.33947 5.62499 4.375 5.62499H8.33333"
              stroke="#BEB9B4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className={styles.profile__form}
        >
          <Controller
            name="firstName"
            control={control}
            rules={{
              required: "Firstname is required",
            }}
            render={({ field }) => (
              <label className={styles.form__label}>
                Имя
                <input
                  {...field}
                  type="text"
                  placeholder="Write your firstname here"
                  className={styles.form__input}
                />
                {errors.firstName && (
                  <p className={styles.form__error_msg}>
                    {errors.firstName.message}
                  </p>
                )}
              </label>
            )}
          />
          <Controller
            name="lastName"
            control={control}
            rules={{
              required: "Lastname is required",
            }}
            render={({ field }) => (
              <label className={styles.form__label}>
                Фамилия
                <input
                  {...field}
                  type="text"
                  placeholder="Write your lastname here"
                />
                {errors.lastName && (
                  <p className={styles.form__error_msg}>
                    {errors.lastName.message}
                  </p>
                )}
              </label>
            )}
          />
          <Controller
            name="middleName"
            control={control}
            render={({ field }) => (
              <label className={styles.form__label}>
                Отчество
                <input
                  {...field}
                  type="text"
                  placeholder="Write your middlename here"
                />
              </label>
            )}
          />
          <Controller
            name="birthDate"
            control={control}
            render={({ field }) => (
              <label className={styles.form__label}>
                Дата рождения
                <input {...field} type="date" placeholder="01.01.1970" />
              </label>
            )}
          />
          <Controller
            name="gender"
            control={control}
            render={({ field }) => (
              <>
                <p>Выберите пол</p>
                <div className={styles.form__select_gender}>
                  <label htmlFor="male" className={styles.label__gender}>
                    <input
                      type="radio"
                      id="male"
                      value={GenderType.Male}
                      checked={field.value === GenderType.Male}
                      onChange={(event) => field.onChange(event.target.value)}
                      className={styles.gender}
                    />
                    Мужской
                  </label>
                  <label htmlFor="female" className={styles.label__gender}>
                    <input
                      type="radio"
                      id="female"
                      value={GenderType.Female}
                      checked={field.value === GenderType.Female}
                      onChange={(event) => field.onChange(event.target.value)}
                      className={styles.gender}
                    />
                    Женский
                  </label>
                </div>
              </>
            )}
          />
          <Controller
            name="email"
            control={control}
            rules={{
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address",
              },
            }}
            render={({ field }) => (
              <label htmlFor="email" className={styles.form__label}>
                Email
                <input
                  {...field}
                  placeholder="Write your email here"
                  type="email"
                />
                {errors.email && (
                  <span className={styles.form__error_msg}>
                    Неверный формат email
                  </span>
                )}
              </label>
            )}
          />
          <Controller
            name="phone"
            control={control}
            rules={{
              required: "Phone number is required",
            }}
            render={({ field }) => (
              <label htmlFor="phone" className={styles.form__label}>
                Номер телефона
                <input
                  {...field}
                  placeholder="Write your phone number here"
                  type="tel"
                />
                {errors.phone && (
                  <span className={styles.form__error_msg}>
                    Номер телефона введен неверно
                  </span>
                )}
              </label>
            )}
          />
          <Controller
            name="country"
            control={control}
            render={({ field }) => (
              <label className={styles.form__label}>
                Страна
                <input
                  {...field}
                  type="text"
                  placeholder="Write your country here"
                />
                {errors.country && (
                  <p className={styles.form__error_msg}>
                    {errors.country.message}
                  </p>
                )}
              </label>
            )}
          />
          <div className={styles.edit__profile_btns}>
            <button
              type="button"
              className={styles.profile__cancel_btn}
              onClick={() => setIsOpenAttentionModal(true)}
              disabled={!isDirty}
            >
              Отменить
            </button>
            <button
              type="submit"
              className={styles.profile__save_btn}
              disabled={!isDirty}
            >
              Сохранить
            </button>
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
