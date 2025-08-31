import { useState } from "react";

import { LogInForm } from "../../../../features/user/ui/LogInForm/LogInForm";
import { LogUpForm } from "../../../../features/user/ui/LogUpForm/LogUpForm";
import { Tabs } from "../../../../shared/ui/tabs/Tabs/Tabs";
import { Logo } from "../../../../shared/ui/logo/Logo";

import styles from "./AuthLayout.module.scss";

export const AuthLayout = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className={styles.auth}>
      <Logo />
      <Tabs
        firstContent="Авторизация"
        secondContent="Регистрация"
        firstOnClick={setIsLogin}
        secondOnClick={setIsLogin}
      />
      {isLogin ? <LogInForm /> : <LogUpForm />}
    </div>
  );
};
