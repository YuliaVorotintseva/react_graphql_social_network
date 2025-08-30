import { useState } from "react";

import { LogInForm } from "../../../../features/user/ui/LogInForm/LogInForm";
import { LogUpForm } from "../../../../features/user/ui/LogUpForm/LogUpForm";
import { Logo } from "../../../../shared/ui/Logo/Logo";

import styles from "./AuthLayout.module.scss";

export const AuthLayout = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className={styles.auth}>
      <Logo />
      <div className={styles.auth__btns}>
        <button
          className={styles.auth__btn_login}
          onClick={() => setIsLogin(true)}
        >
          Авторизация
        </button>
        <button
          className={styles.auth__btn_logup}
          onClick={() => setIsLogin(false)}
        >
          Регистрация
        </button>
      </div>
      {isLogin ? <LogInForm /> : <LogUpForm />}
    </div>
  );
};
