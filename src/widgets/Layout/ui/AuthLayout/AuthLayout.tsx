import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { Tabs } from "../../../../shared/ui/tabs/Tabs/Tabs";
import { Logo } from "../../../../shared/ui/logo/Logo";
import { ROUTES } from "../../../../shared/config/routes";

import styles from "./AuthLayout.module.scss";

export const AuthLayout = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (isLogin) {
      navigate(ROUTES.LOGIN);
    } else {
      navigate(ROUTES.LOGUP);
    }
  }, [isLogin, navigate]);

  return (
    <div className={styles.auth}>
      <Logo />
      <Tabs
        index={0}
        tabs={[{ content: "Авторизация" }, { content: "Регистрация" }]}
        onChange={() => setIsLogin((prevState) => !prevState)}
      />
      <Outlet />
    </div>
  );
};
