import type { FC } from "react";

import { IconButton } from "../../../../../shared/ui/buttons/icons/icon/IconButton";
import { CloseIcon } from "../../../../../shared/assets/icons/CloseIcon";
import { Button } from "../../../../../shared/ui/buttons/primary/Button";

import styles from "./DeleteAttentionModal.module.scss";

type DeleteAttentionModalProps = {
  onClose: () => void;
  onDelete: () => void;
};

export const DeleteAttentionModal: FC<DeleteAttentionModalProps> = ({
  onClose,
  onDelete,
}) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.btn__close}>
          <IconButton svgIcon={<CloseIcon />} onClick={onClose} />
        </div>
        <div className={styles.modal__content}>
          <h3>Удалить эту запись?</h3>
          <p>После удаления, запись нельзя будет восстановить.</p>
        </div>
        <div className={styles.modal_btns}>
          <Button
            type="button"
            content="Отменить"
            onClick={onClose}
            variant="secondary"
          />
          <Button type="button" content="Удалить" onClick={onDelete} />
        </div>
      </div>
    </div>
  );
};
