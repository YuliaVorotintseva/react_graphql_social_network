import { useNavigate } from "react-router-dom";

import { Button } from "../../../../../shared/ui/buttons/primary/Button";
import { ROUTES } from "../../../../../shared/config/routes";

import styles from "./EmptyFavoritePostsPage.module.scss";

export const EmptyFavoritePostsPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.empty__page}>
      <div className={styles.img}></div>
      <div className={styles.info}>
        <p>У Вас пока нет избранных постов</p>
        <Button
          type="button"
          content="На главную"
          onClick={() => navigate(ROUTES.POSTS, { replace: true })}
        />
      </div>
    </div>
  );
};
