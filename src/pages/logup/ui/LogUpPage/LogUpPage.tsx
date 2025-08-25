import { Controller, useForm } from "react-hook-form";

import { useAuth } from "../../../../app/contexts/AuthContext/useAuth";
import type { RegistrationData } from "../../../../shared/types";

import styles from "./Logup.module.scss";

type LogupFormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export const LogUpPage = () => {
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
    <form onSubmit={handleSubmit(onSubmit)} className={styles.logup}>
      <Controller
        name="name"
        control={control}
        rules={{
          required: "Name is required",
          minLength: 4,
        }}
        render={({ field }) => (
          <>
            <input {...field} placeholder="Write your name here" type="text" />
            {errors.name && (
              <span className={styles.form__error_msg}>
                {errors.name.message}
              </span>
            )}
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
          <>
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
          </>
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
          <>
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
          </>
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
          <>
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
          </>
        )}
      />
      <button type="submit" className={styles.form__btn_submit}>
        Logup
      </button>
    </form>
  );
};
