import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { Logo } from "../../../../../../../../shared/ui/logo/Logo";
import { Avatar } from "../../../../../../../../shared/ui/avatar/Avatar";
import { ProfileInfo } from "../../../profile/ProfileInfo";
import { ToggleSwitch } from "./ToggleSwitch/ToggleSwitch";
import { MenuButton } from "../../../../../../../../shared/ui/buttons/menu/MenuButton";
import { ROUTES } from "../../../../../../../../shared/config/routes";
import { useTheme } from "../../../../../../../../shared/libs/ThemeContext/useTheme";
import { LocalStorageService } from "../../../../../../../../shared/services/LocalStorageService";

import styles from "./Header.module.scss";

const headerLinks = {
  [ROUTES.PROFILE]: "Мой профиль",
  [ROUTES.POSTS]: "Главная",
  [ROUTES.MY_POSTS]: "Мои посты",
  [ROUTES.FAVORITES]: "Избранное",
  [ROUTES.POSTS_CREATE]: "Создание поста",
};

export const Header = () => {
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const location = useLocation();
  const { theme } = useTheme();

  const user = LocalStorageService.getUser();
  const currentLink = location.pathname;

  const getClassName = (item: string) =>
    item === currentLink
      ? `${styles.menu__item} ${styles.item__active}`
      : styles.menu__item;

  return (
    <header className={styles.header}>
      <div className={styles.logo__desktop}>
        <Logo />
      </div>
      <div className={styles.logo__mobile}>
        <MenuButton onClick={() => setIsOpenMenu(!isOpenMenu)} />
        {isOpenMenu ? <Logo /> : <h1>{headerLinks[currentLink]}</h1>}
      </div>
      <div className={styles.header__menu_desktop}>
        <div className={styles.menu__items}>
          <Link to={ROUTES.POSTS} className={getClassName(ROUTES.POSTS)}>
            {headerLinks[ROUTES.POSTS]}
          </Link>
          <Link to={ROUTES.MY_POSTS} className={getClassName(ROUTES.MY_POSTS)}>
            {headerLinks[ROUTES.MY_POSTS]}
          </Link>
          <Link
            to={ROUTES.FAVORITES}
            className={getClassName(ROUTES.FAVORITES)}
          >
            {headerLinks[ROUTES.FAVORITES]}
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
              {headerLinks[ROUTES.PROFILE]}
            </Link>
            <Link to={ROUTES.POSTS} className={styles.menu__item}>
              {headerLinks[ROUTES.POSTS]}
            </Link>
            <Link to={ROUTES.MY_POSTS} className={styles.menu__item}>
              {headerLinks[ROUTES.MY_POSTS]}
            </Link>
            <Link to={ROUTES.FAVORITES} className={styles.menu__item}>
              {headerLinks[ROUTES.FAVORITES]}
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
