import { useNavigate } from "react-router-dom";

import { logout } from "../../../../../../../features/user/api/logout";

import styles from "./ProfileOptions.module.scss";

export const ProfileOptions = () => {
  const navigate = useNavigate();

  const handleOnClickToProfile = () => navigate("/profile", { replace: true });

  const handleOnClickLogout = () => {
    logout();
    navigate("/login", { replace: true });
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
