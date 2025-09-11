import { useNavigate } from "react-router-dom";

import { Button } from "../../../../../shared/ui/buttons/primary/Button";
import { ROUTES } from "../../../../../shared/config/routes";

import styles from "./EmptyMyPostsPage.module.scss";

export const EmptyMyPostsPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.empty__page}>
      <div className={styles.img}></div>
      <div className={styles.info}>
        <p>У Вас пока нет ни одного поста</p>
        <Button
          type="button"
          content="Создать пост"
          onClick={() => navigate(ROUTES.POSTS_CREATE, { replace: true })}
        />
      </div>
    </div>
  );
};
