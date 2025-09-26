import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { EmailController } from "../../../../shared/ui/inputs/default/EmailController/EmailController";
import { PasswordController } from "../../../../shared/ui/inputs/password/PasswordController/PasswordController";
import { Button } from "../../../../shared/ui/buttons/primary/Button";
import { useLogin } from "../../modal/useLogin";
import type { SignInRequest } from "../../../../shared/types/api-types";
import { ROUTES } from "../../../../shared/config/routes";

import styles from "../styles/AuthForm.module.scss";

export type LoginFormData = {
  email: string;
  password: string;
};

export const LogInForm = () => {
  const [loginError, setLoginError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { login, loading } = useLogin();
  const { control, handleSubmit } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onBlur",
  });

  const onSubmit = async (input: SignInRequest) => {
    try {
      setLoginError(null);
      await login(input);
      navigate(ROUTES.POSTS, { replace: true });
    } catch (error: unknown) {
      console.log(error);
      setLoginError("Неправильный логин или пароль");
    }
  };

  return (
    <div className={styles.login}>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <div className={styles.form__wrap}>
          <p className={styles.info}>
            Введите Ваш Email и пароль, чтобы войти в аккаунт.
          </p>
          <EmailController
            name="email"
            control={control}
            placeholder="Write your email here"
          />
          <PasswordController
            name="password"
            control={control}
            placeholder="Write your password here"
          />
          {loginError && <span className="error">{loginError}</span>}
        </div>
        <Button content="Войти" classBtnWidth="large" isLoading={loading} />
      </form>
    </div>
  );
};
