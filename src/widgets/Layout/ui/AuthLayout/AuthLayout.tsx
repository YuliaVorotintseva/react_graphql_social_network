import { useLocation, useNavigate } from "react-router-dom";

import { LogInForm } from "../../../../features/user/ui/LogInForm/LogInForm";
import { LogUpForm } from "../../../../features/user/ui/LogUpForm/LogUpForm";
import { Tabs } from "../../../../shared/ui/tabs/Tabs/Tabs";
import { Logo } from "../../../../shared/ui/logo/Logo";
import { ROUTES } from "../../../../shared/config/routes";

import styles from "./AuthLayout.module.scss";

export const AuthLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isLogin = location.pathname === ROUTES.LOGIN;

  const handleTabClick = (isLogin: boolean) => {
    if (isLogin) {
      navigate(ROUTES.LOGIN);
    } else {
      navigate(ROUTES.LOGUP);
    }
  };

  return (
    <div className={styles.auth}>
      <Logo />
      <Tabs
        firstContent="Авторизация"
        secondContent="Регистрация"
        firstOnClick={() => handleTabClick(true)}
        secondOnClick={() => handleTabClick(false)}
        activeTab={isLogin ? 0 : 1}
      />
      {isLogin ? <LogInForm /> : <LogUpForm />}
    </div>
  );
};
