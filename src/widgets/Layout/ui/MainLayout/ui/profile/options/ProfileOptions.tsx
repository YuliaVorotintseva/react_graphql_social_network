import { useNavigate } from "react-router-dom";

import { logout } from "../../../api/logout";
import { ROUTES } from "../../../../../../../shared/config/routes";
import { useAuth } from "../../../../../../../app/contexts/AuthContext/useAuth";

import styles from "./ProfileOptions.module.scss";

export const ProfileOptions = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleOnClickToProfile = () =>
    navigate(ROUTES.PROFILE, { replace: true });

  const handleOnClickLogout = () => {
    logout();
    setUser(null);
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <div className={styles.wrap__options}>
      <button className={styles.options__btn} onClick={handleOnClickToProfile}>
        Мой профиль
      </button>
      <button className={styles.options__btn} onClick={handleOnClickLogout}>
        Выйти
      </button>
    </div>
  );
};
