import styles from "./CloseAttentionModal.module.scss";

type CloseAttentionModalProps = {
  onReset: () => void;
  onSave: () => void;
};

export const CloseAttentionModal: React.FC<CloseAttentionModalProps> = ({
  onReset,
  onSave,
}) => (
  <div className={styles.overlay}>
    <div className={styles.modal}>
      <div className={styles.modal__info}>
        <h3>Выйти без сохранения изменений?</h3>
        <p>Внесенные изменения не будут сохранены</p>
      </div>
      <div className={styles.modal__btns}>
        <button className={styles.modal__reset_btn} onClick={onReset}>
          Не сохранять
        </button>
        <button className={styles.modal__save_btn} onClick={onSave}>
          Сохранить
        </button>
      </div>
    </div>
  </div>
);
