import { Controller, useForm } from "react-hook-form";

import type { SignInRequest } from "../../../../shared/types/api-types";
import { useLogin } from "../../api/useLogin";

import styles from "../styles/AuthForm.module.scss";

type LoginFormData = {
  email: string;
  password: string;
};

export const LogInForm = () => {
  const login = useLogin();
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

  const onSubmit = async (input: SignInRequest) => {
    try {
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
