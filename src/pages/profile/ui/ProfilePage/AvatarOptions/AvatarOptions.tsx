import { useRef, type ChangeEvent } from "react";

import { useAuth } from "../../../../../app/contexts/AuthContext/useAuth";
import { useUpdate } from "../../../../../features/user/api/useUpdate";
import { deleteFile } from "../../../../../shared/api/fetcher/deleteFile";
import { useFileUpload } from "../../../../../shared/api/fetcher/useFileUpload";
import { type EditProfileRequest } from "../../../../../shared/types/api-types";

import styles from "./AvatarOptions.module.scss";

export const AvatarOptions = () => {
  const { user } = useAuth();
  const { uploadFile } = useFileUpload();
  const update = useUpdate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDeleteAvatar = async () => {
    if (!user?.avatarUrl) {
      return;
    }

    await deleteFile("AVATARS", user.avatarUrl);
  };

  const handleUploadAvatar = async (avatarFile: File) => {
    if (!user) {
      return;
    }

    const response = await uploadFile(avatarFile, "AVATARS");
    const updatedUser = { ...user, avatarUrl: response };
    await update(updatedUser as EditProfileRequest);
  };

  const handleOpenDialog = () => fileInputRef.current?.click();

  const handleSelectFile = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      handleUploadAvatar(files[0]);
    }
    event.target.value = "";
  };

  return (
    <div className={styles.wrap__options}>
      {user?.avatarUrl && (
        <button className={styles.options__btn} onClick={handleDeleteAvatar}>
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
      <button className={styles.options__btn} onClick={handleOpenDialog}>
        Загрузить фото
      </button>
    </div>
  );
};
