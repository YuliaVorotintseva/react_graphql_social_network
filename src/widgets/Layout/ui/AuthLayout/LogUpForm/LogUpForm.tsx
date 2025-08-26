import { Controller, useForm } from "react-hook-form";

import { useAuth } from "../../../../../app/contexts/AuthContext/useAuth";
import type { RegistrationData } from "../../../../../shared/types";

import styles from "../AuthForm.module.scss";

type LogupFormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export const LogUpForm = () => {
  const {
    control,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<LogupFormData>();
  const { logup } = useAuth();

  const onSubmit = async (data: RegistrationData) => {
    try {
      await logup({ ...data });
    } catch (error) {
      console.log(error);
    }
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
        name="confirmPassword"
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
            {errors.confirmPassword && (
              <span className={styles.form__error_msg}>
                {errors.confirmPassword.message}
              </span>
            )}
          </label>
        )}
      />
      <button type="submit" className={styles.form__btn_submit}>
        Logup
      </button>
    </form>
  );
};
