import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { EmailController } from "../../../../shared/components/controllers/EmailController/EmailController";
import { PasswordController } from "../../../../shared/components/controllers/PasswordController/PasswordController";
import { Button } from "../../../../shared/ui/buttons/primary/Button";
import { useLogin } from "../../api/useLogin";
import type { SignInRequest } from "../../../../shared/types/api-types";

import styles from "../styles/AuthForm.module.scss";

export type LoginFormData = {
  email: string;
  password: string;
};

export const LogInForm = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const navigate = useNavigate();
  const login = useLogin();
  const { control, handleSubmit } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/posts", { replace: true });
    }
  }, [isLoggedIn, navigate]);

  const onSubmit = async (input: SignInRequest) => {
    try {
      setLoginError(null);
      await login(input);
      setIsLoggedIn(true);
    } catch (error) {
      console.log(error);
      setLoginError(error instanceof Error ? error.message : "Login failed");
      setIsLoggedIn(false);
    }
  };

  return (
    <div className={styles.login}>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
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
        {loginError && (
          <span className={styles.form__error_msg}>{loginError}</span>
        )}
        <Button content="Войти" classBtnWidth="large" />
      </form>
    </div>
  );
};
