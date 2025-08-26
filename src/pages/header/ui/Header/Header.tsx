import styles from "./Header.module.scss";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.header__logo}>
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.75 21.5C10.7285 15.5702 5.92384 10.7699 0 10.7699C5.93706 10.7699 10.75 5.94801 10.75 0C10.7714 5.92976 15.5762 10.7301 21.5 10.7301C15.5628 10.7301 10.75 15.552 10.75 21.5Z"
            fill="#EE683E"
          />
        </svg>
        <p className={styles.header__logo_h1}>MyFeed</p>
      </div>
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
    </header>
  );
};
