import { useRef, type ChangeEvent, type FC } from "react";

import { LocalStorageService } from "../../../../../shared/services/LocalStorageService";
import { deleteFile } from "../../../../../shared/api/fetcher/deleteFile";
import { useFileUpload } from "../../../../../shared/api/fetcher/useFileUpload";

import styles from "./AvatarOptions.module.scss";

type AvatarOptionsProps = {
  setAvatarUrl: (url: string | undefined) => void;
};

export const AvatarOptions: FC<AvatarOptionsProps> = ({ setAvatarUrl }) => {
  const { uploadFile } = useFileUpload();
  const user = LocalStorageService.getUser();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDeleteAvatar = async () => {
    if (!user?.avatarUrl) {
      return;
    }

    await deleteFile("AVATARS", user.avatarUrl);
    setAvatarUrl(undefined);
  };

  const handleUploadAvatar = async (avatarFile: File) => {
    if (!user) {
      return;
    }

    const response = await uploadFile(avatarFile, "AVATARS");
    setAvatarUrl(response);
  };

  const handleSelectFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      await handleUploadAvatar(files[0]);
    }
    event.target.value = "";
  };

  const handleOpenDialog = () => fileInputRef.current?.click();

  return (
    <div className={styles.wrap__options}>
      {user?.avatarUrl && (
        <button
          className={`${styles.options__btn} ${styles.delete}`}
          onClick={handleDeleteAvatar}
        >
          Удалить фото
        </button>
      )}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleSelectFile}
        accept="image/jpeg, image/png, image/gif, image/webp"
        className={styles.hidden}
      />
      <button
        className={`${styles.options__btn} ${styles.upload}`}
        onClick={handleOpenDialog}
      >
        Загрузить фото
      </button>
    </div>
  );
};
