import { Controller, useForm } from "react-hook-form";

import { useAuth } from "../../../../app/contexts/AuthContext/useAuth";
import type { LoginData } from "../../../../shared/types";

import styles from "./Login.module.scss";

type LoginFormData = {
  email: string;
  password: string;
};

export const LogInPage = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();
  const { login } = useAuth();

  const onSubmit = async (data: LoginData) => {
    try {
      await login({ email: data.email, password: data.password });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.login}>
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
      <button type="submit" className={styles.form__btn_submit}>
        Login
      </button>
    </form>
  );
};
