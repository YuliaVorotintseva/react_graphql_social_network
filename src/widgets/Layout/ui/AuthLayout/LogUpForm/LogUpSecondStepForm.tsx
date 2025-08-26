import { Controller, useForm } from "react-hook-form";

import type { RegistrationSecondStepFormData } from "../../../../../shared/types";

import styles from "../AuthForm.module.scss";
import type { FC } from "react";

type LogupSecondStepFormData = {
  firstName: string;
  lastName: string;
  patronymic: string;
};

export type LogUpSecondStepFormProps = {
  onSubmit: (data: RegistrationSecondStepFormData) => void;
};

export const LogUpSecondStepForm: FC<LogUpSecondStepFormProps> = ({
  onSubmit,
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LogupSecondStepFormData>();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <p className={styles.info}>
        Чтобы создать аккаунт введите Ваш Email и придумайте пароль.
      </p>
      <Controller
        name="firstName"
        control={control}
        rules={{
          required: "Firstname is required",
        }}
        render={({ field }) => (
          <label htmlFor="email" className={styles.form__label}>
            Email
            <input
              {...field}
              placeholder="Write your email here"
              type="email"
            />
            {errors.firstName && (
              <span className={styles.form__error_msg}>
                {errors.firstName.message}
              </span>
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
          <label htmlFor="password" className={styles.form__label}>
            Пароль
            <input
              {...field}
              placeholder="Write your password here"
              type="password"
            />
            {errors.lastName && (
              <span className={styles.form__error_msg}>
                {errors.lastName.message}
              </span>
            )}
          </label>
        )}
      />
      <Controller
        name="patronymic"
        control={control}
        render={({ field }) => (
          <label htmlFor="password" className={styles.form__label}>
            Введите пароль еще раз
            <input
              {...field}
              placeholder="Write your password again"
              type="password"
            />
          </label>
        )}
      />
      <button type="submit" className={styles.form__btn_submit}>
        Logup
      </button>
    </form>
  );
};
