import type { FC } from "react";
import { Controller, useForm } from "react-hook-form";

import type { RegistrationFirstStepData } from "../../../../shared/types/types";

import styles from "../styles/AuthForm.module.scss";

type LogupFirstStepFormData = {
  email: string;
  password: string;
  passwordConfirm: string;
};

export type LogUpFirstStepFormProps = {
  onContinue: (data: RegistrationFirstStepData) => void;
};

export const LogUpFirstStepForm: FC<LogUpFirstStepFormProps> = ({
  onContinue,
}) => {
  const {
    control,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<LogupFirstStepFormData>({
    defaultValues: {
      email: "",
      password: "",
      passwordConfirm: "",
    },
  });

  const onSubmit = (data: RegistrationFirstStepData) => {
    onContinue(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <p className={styles.info}>
        Чтобы создать аккаунт введите Ваш Email и придумайте пароль.
      </p>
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
                {errors.email.message}
              </span>
            )}
          </label>
        )}
      />
      <Controller
        name="password"
        control={control}
        rules={{
          required: "Password is required",
          minLength: 4,
        }}
        render={({ field }) => (
          <label htmlFor="password" className={styles.form__label}>
            Пароль
            <input
              {...field}
              placeholder="Write your password here"
              type="password"
            />
            {errors.password && (
              <span className={styles.form__error_msg}>
                {errors.password.message}
              </span>
            )}
          </label>
        )}
      />
      <Controller
        name="passwordConfirm"
        control={control}
        rules={{
          required: "Confirm passord is required",
          validate: (value) =>
            value === watch("password") || "Passwords do not match",
          minLength: 4,
        }}
        render={({ field }) => (
          <label htmlFor="password" className={styles.form__label}>
            Введите пароль еще раз
            <input
              {...field}
              placeholder="Write your password again"
              type="password"
            />
            {errors.passwordConfirm && (
              <span className={styles.form__error_msg}>
                {errors.passwordConfirm.message}
              </span>
            )}
          </label>
        )}
      />
      <button type="submit" className={styles.form__btn_submit}>
        Далее
      </button>
    </form>
  );
};
