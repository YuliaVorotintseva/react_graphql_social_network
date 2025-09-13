import { useRef, useState, type ChangeEvent, type FC } from "react";

import { IconButton } from "../../../../../shared/ui/buttons/icons/icon/IconButton";
import { useFileUpload } from "../../../../../shared/api/fetcher/useFileUpload";
import { deleteFile } from "../../../../../shared/api/fetcher/deleteFile";
import { CloseIcon } from "../../../../../shared/assets/icons/CloseIcon";
import { Avatar } from "../../../../../shared/ui/avatar/Avatar";

import styles from "./AvatarOptiosModal.module.scss";

type AvatarOptiosModalProps = {
  avatarUrl: string;
  setUpdatedUrl: (url: string) => void;
};

export const AvatarOptiosModal: FC<AvatarOptiosModalProps> = ({
  avatarUrl,
  setUpdatedUrl,
}) => {
  const [previewUrl, setPreviewUrl] = useState<string>(avatarUrl);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { uploadFile } = useFileUpload();
  const acceptedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];

  const handleFile = async (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      setPreviewUrl(event.target?.result as string);
    };
    reader.readAsDataURL(file);

    const response = await uploadFile(file, "AVATARS");
    setUpdatedUrl(response);
  };

  const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    const files = event.target.files;

    if (files && files.length > 0) {
      handleFile(files[0]);
      setIsModalOpen(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleDeleteAvatar = async () => {
    await deleteFile("AVATARS", previewUrl);

    setPreviewUrl(avatarUrl);
    setUpdatedUrl(avatarUrl);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div
        className={styles.wrap}
        onClick={previewUrl ? openModal : triggerFileInput}
      >
        {previewUrl ? (
          <Avatar avatarUrl={previewUrl} format="profile" />
        ) : (
          <Avatar avatarUrl={avatarUrl} format="profile" />
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedTypes.join(",")}
        onChange={handleFileInput}
        className={styles.hidden}
      />

      {isModalOpen && (
        <div className={styles.overlay} onClick={closeModal}>
          <div className={styles.modal}>
            <div className={styles.modal__header}>
              <h3>Аватар профиля</h3>
              <IconButton svgIcon={<CloseIcon />} onClick={closeModal} />
            </div>

            <button
              className={styles.options__btn}
              onClick={() => {
                handleDeleteAvatar();
                closeModal();
              }}
            >
              Удалить фото
            </button>

            <button
              className={`${styles.options__btn} ${styles.upload}`}
              onClick={() => triggerFileInput()}
            >
              Загрузить фото
            </button>
          </div>
        </div>
      )}
    </>
  );
};
