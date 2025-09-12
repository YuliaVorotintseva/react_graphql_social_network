import styles from "./ServerErrorPage.module.scss";

export const ServerErrorPage = () => (
  <div className={styles.error__page}>
    <div className={styles.error__img}></div>
    <div className={styles.error__info}>
      <h2>Ошибка сервера</h2>
      <p>
        На сервере произошла непредвиденная ошибка. Пожалуйста, подождите,она
        вскоре будет исправлена.
      </p>
    </div>
  </div>
);
