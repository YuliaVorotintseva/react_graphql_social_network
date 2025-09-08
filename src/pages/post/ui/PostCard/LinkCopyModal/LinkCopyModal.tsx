import { type FC } from "react";

import { Button } from "../../../../../shared/ui/buttons/primary/Button";
import { IconButton } from "../../../../../shared/ui/buttons/icons/icon/IconButton";

import styles from "./LinkCopyModal.module.scss";

type LinkCopyModalProps = {
  link: string;
  onClose: () => void;
};

export const LinkCopyModal: FC<LinkCopyModalProps> = ({ link, onClose }) => {
  const svgCloseIcon = (
    <svg
      width="25"
      height="24"
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.5 18L18.5 6M6.5 6L18.5 18"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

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
            <IconButton svgIcon={svgCloseIcon} onClick={onClose} />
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
