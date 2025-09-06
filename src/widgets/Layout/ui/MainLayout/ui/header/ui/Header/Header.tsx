import { Logo } from "../../../../../../../../shared/ui/logo/Logo";
import { ProfileInfo } from "../../../profile/ProfileInfo";
import { ToggleSwitch } from "./ToggleSwitch/ToggleSwitch";

import styles from "./Header.module.scss";

export const Header = () => {
  return (
    <header className={styles.header}>
      <Logo />
      <div className={styles.header__menu}>
        <a href="/posts" className={styles.header__menu_a}>
          Главная
        </a>
        <a href="/myposts" className={styles.header__menu_a}>
          Мои посты
        </a>
        <a href="/favorites" className={styles.header__menu_a}>
          Избранное
        </a>
      </div>
      <ToggleSwitch />
      <ProfileInfo />
    </header>
  );
};
