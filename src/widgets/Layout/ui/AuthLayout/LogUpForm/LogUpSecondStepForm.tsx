import type { FC } from "react";
import { Controller, useForm } from "react-hook-form";

import type { RegistrationSecondStepFormData } from "../../../../../shared/types";

import styles from "../AuthForm.module.scss";

type LogupSecondStepFormData = {
  firstname: string;
  lastname: string;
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
  } = useForm<LogupSecondStepFormData>({
    defaultValues: {
      firstname: "",
      lastname: "",
      patronymic: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <p className={styles.info}>Дополните свой профиль личной информацией.</p>
      <Controller
        name="firstname"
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
            {errors.firstname && (
              <span className={styles.form__error_msg}>
                {errors.firstname.message}
              </span>
            )}
          </label>
        )}
      />
      <Controller
        name="lastname"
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
            {errors.lastname && (
              <span className={styles.form__error_msg}>
                {errors.lastname.message}
              </span>
            )}
          </label>
        )}
      />
      <Controller
        name="patronymic"
        control={control}
        render={({ field }) => (
          <label htmlFor="patronymic" className={styles.form__label}>
            Отчество
            <input
              {...field}
              placeholder="Write your patronymic here"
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
