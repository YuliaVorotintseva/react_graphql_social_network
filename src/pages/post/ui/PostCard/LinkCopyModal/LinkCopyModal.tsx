import { type FC } from "react";

import { Button } from "../../../../../shared/ui/buttons/primary/Button";
import { CloseIcon } from "../../../../../shared/assets/icons/CloseIcon";
import { IconButton } from "../../../../../shared/ui/buttons/icons/icon/IconButton";

import styles from "./LinkCopyModal.module.scss";

type LinkCopyModalProps = {
  link: string;
  onClose: () => void;
};

export const LinkCopyModal: FC<LinkCopyModalProps> = ({ link, onClose }) => {
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      alert("Ссылка успешно скопирована.");
    } catch (error) {
      console.log(error);
      alert("Не удалось скопировать ссылку.");
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.link__card}>
          <div className={styles.card__header}>
            <h3>Поделиться этим постом</h3>
            <div className={styles.btn__close}>
              <IconButton svgIcon={<CloseIcon />} onClick={onClose} />
            </div>
          </div>
          <label className={styles.label}>
            Ссылка
            <input type="text" value={link} className={styles.input} readOnly />
          </label>
          <Button
            type="button"
            content="Скопировать ссылку"
            classBtnWidth="large"
            onClick={handleCopyLink}
          />
        </div>
      </div>
    </div>
  );
};
