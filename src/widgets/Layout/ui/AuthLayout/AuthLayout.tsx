import { Outlet, useNavigate } from "react-router-dom";

import { Logo } from "../../../../shared/ui/Logo/Logo";

import styles from "./AuthLayout.module.scss";

export const AuthLayout = () => {
  const navigate = useNavigate();
  return (
    <div className={styles.auth}>
      <Logo />
      <div className={styles.auth__btns}>
        <button
          className={styles.auth__btn_useLogin}
          onClick={() => navigate("/useLogin", { replace: true })}
        >
          Авторизация
        </button>
        <button
          className={styles.auth__btn_useLogup}
          onClick={() => navigate("/useLogup", { replace: true })}
        >
          Регистрация
        </button>
      </div>
      <Outlet />
    </div>
  );
};
