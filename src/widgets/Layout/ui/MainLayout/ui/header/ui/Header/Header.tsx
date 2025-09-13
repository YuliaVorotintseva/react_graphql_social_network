import { useState } from "react";
import { Link } from "react-router-dom";

import { Logo } from "../../../../../../../../shared/ui/logo/Logo";
import { ProfileInfo } from "../../../profile/ProfileInfo";
import { ToggleSwitch } from "./ToggleSwitch/ToggleSwitch";
import { MenuButton } from "../../../../../../../../shared/ui/buttons/menu/MenuButton";

import styles from "./Header.module.scss";
import { ROUTES } from "../../../../../../../../shared/config/routes";
import { useAuth } from "../../../../../../../../app/contexts/AuthContext/useAuth";
import { Avatar } from "../../../../../../../../shared/ui/avatar/Avatar";
import { useTheme } from "../../../../../../../../app/contexts/ThemeContext/useTheme";

export const Header = () => {
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const { user } = useAuth();
  const { theme } = useTheme();

  return (
    <header className={styles.header}>
      <MenuButton onClick={() => setIsOpenMenu(!isOpenMenu)} />
      <Logo />
      <div className={styles.header__menu_desktop}>
        <div className={styles.menu__items}>
          <Link to={ROUTES.POSTS} className={styles.menu__item}>
            Главная
          </Link>
          <Link to={ROUTES.MY_POSTS} className={styles.menu__item}>
            Мои посты
          </Link>
          <Link to={ROUTES.FAVORITES} className={styles.menu__item}>
            Избранное
          </Link>
        </div>
        <div className={styles.menu__settings}>
          <ToggleSwitch />
          <ProfileInfo />
        </div>
      </div>
      <div
        className={`${isOpenMenu ? styles.header__menu_mobile : styles.hidden}`}
      >
        <div className={styles.menu__content}>
          <div className={styles.profile__info}>
            <Avatar avatarUrl={user?.avatarUrl} format="post" />
            <p>{`${user?.firstName} ${user?.lastName}`}</p>
          </div>
          <div className={styles.menu__items}>
            <Link to={ROUTES.PROFILE} className={styles.menu__item}>
              Мой профиль
            </Link>
            <Link to={ROUTES.POSTS} className={styles.menu__item}>
              Главная
            </Link>
            <Link to={ROUTES.MY_POSTS} className={styles.menu__item}>
              Мои посты
            </Link>
            <Link to={ROUTES.FAVORITES} className={styles.menu__item}>
              Избранное
            </Link>
            <Link to={ROUTES.LOGIN} className={styles.menu__item}>
              Выйти
            </Link>
          </div>
        </div>
        <div className={styles.theme}>
          <span>{theme === "light" ? "Светлая тема" : "Темная тема"}</span>
          <ToggleSwitch />
        </div>
      </div>
    </header>
  );
};
