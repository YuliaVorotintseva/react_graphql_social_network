import { Logo } from "../../../../../../../../shared/ui/logo/Logo";
import { ProfileInfo } from "../../../profile/ProfileInfo";

import styles from "./Header.module.scss";

export const Header = () => {
  return (
    <header className={styles.header}>
      <Logo />
      <div className={styles.header__menu}>
        <a href="#" className={styles.header__menu_a}>
          Главная
        </a>
        <a href="#" className={styles.header__menu_a}>
          Мои посты
        </a>
        <a href="#" className={styles.header__menu_a}>
          Избранное
        </a>
      </div>
      <div className={styles.header__profile}></div>
      <ProfileInfo />
    </header>
  );
};
