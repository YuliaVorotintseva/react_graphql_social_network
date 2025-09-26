import { useState, type FC } from "react";

import { Alert } from "../../../../../shared/ui/alerts/Alert";
import { Button } from "../../../../../shared/ui/buttons/primary/Button";
import { CloseIcon } from "../../../../../shared/assets/icons/CloseIcon";
import { IconButton } from "../../../../../shared/ui/buttons/icons/icon/IconButton";

import styles from "./LinkCopyModal.module.scss";

type LinkCopyModalProps = {
  link: string;
  onClose: () => void;
};

export const LinkCopyModal: FC<LinkCopyModalProps> = ({ link, onClose }) => {
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleAlertOnClick = () => setIsOpenAlert(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setIsSuccess(true);
    } catch (error: unknown) {
      console.log(error);
      setIsSuccess(false);
    } finally {
      setIsOpenAlert(true);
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
      {isOpenAlert && isSuccess && (
        <Alert
          text="Ссылка успешно скопирована."
          isSuccess={true}
          onClick={handleAlertOnClick}
        />
      )}
      {isOpenAlert && !isSuccess && (
        <Alert
          text="Не удалось скопировать ссылку."
          isSuccess={false}
          onClick={handleAlertOnClick}
        />
      )}
    </div>
  );
};
