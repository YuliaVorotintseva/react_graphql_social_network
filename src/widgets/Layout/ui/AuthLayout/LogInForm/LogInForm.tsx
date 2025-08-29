import { Controller, useForm } from "react-hook-form";

import { useAuth } from "../../../../../app/contexts/AuthContext/useAuth";
import type { LoginData } from "../../../../../shared/types/types";
import type { SignInRequest } from "../../../../../__generated__/types";

import styles from "../AuthForm.module.scss";

type LoginFormData = {
  email: string;
  password: string;
};

export const LogInForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const { login } = useAuth();

  const onSubmit = async (data: LoginData) => {
    try {
      const input: SignInRequest = {
        email: data.email,
        password: data.password,
      };
      await login(input);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={styles.login}>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <p className={styles.info}>
          Введите Ваш Email и пароль, чтобы войти в аккаунт.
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
        <button type="submit" className={styles.form__btn_submit}>
          Войти
        </button>
      </form>
    </div>
  );
};
