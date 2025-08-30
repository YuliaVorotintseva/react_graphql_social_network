import type { FC } from "react";
import { Controller, useForm } from "react-hook-form";

import type { RegistrationSecondStepFormData } from "../../../../shared/types/types";

import styles from "../styles/AuthForm.module.scss";

type LogupSecondStepFormData = {
  firstName: string;
  middleName: string;
  lastName: string;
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
  } = useForm<LogupSecondStepFormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      middleName: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <p className={styles.info}>Дополните свой профиль личной информацией.</p>
      <Controller
        name="firstName"
        control={control}
        rules={{
          required: "Firstname is required",
        }}
        render={({ field }) => (
          <label htmlFor="firstname" className={styles.form__label}>
            Имя
            <input
              {...field}
              placeholder="Write your firstname here"
              type="text"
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
          <label htmlFor="lastname" className={styles.form__label}>
            Фамилия
            <input
              {...field}
              placeholder="Write your lastname here"
              type="text"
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
        name="middleName"
        control={control}
        render={({ field }) => (
          <label htmlFor="middlename" className={styles.form__label}>
            Отчество
            <input
              {...field}
              placeholder="Write your middlename here"
              type="text"
            />
          </label>
        )}
      />
      <button type="submit" className={styles.form__btn_submit}>
        Создать аккаунт
      </button>
    </form>
  );
};
