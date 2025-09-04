import { useGetClassName } from "../../../hooks/useGetClassName";
import { Button } from "../../buttons/primary/Button";

import styles from "./CloseAttentionModal.module.scss";

type CloseAttentionModalProps = {
  onReset: () => void;
  onSave: () => void;
};

export const CloseAttentionModal: React.FC<CloseAttentionModalProps> = ({
  onReset,
  onSave,
}) => {
  const getClassName = useGetClassName(styles);

  return (
    <div className={styles.overlay}>
      <div className={getClassName("modal")}>
        <div className={getClassName("modal__info")}>
          <h3>Выйти без сохранения изменений?</h3>
          <p>Внесенные изменения не будут сохранены</p>
        </div>
        <div className={styles.modal__btns}>
          <Button
            type="button"
            content="Не сохранять"
            isPrimary={false}
            onClick={onReset}
          />
          <Button type="button" content="Сохранить" onClick={onSave} />
        </div>
      </div>
    </div>
  );
};
