import { useRef, useState, type ChangeEvent, type FC } from "react";

import { DefaultImgIcon } from "../../../assets/icons/DefaultImgIcon";
import { ProgressBar } from "../progressBar/ProgressBar";

import styles from "./CameraInput.module.scss";

export type CameraInputProps = {
  onUpload: (file: File) => void;
  progress: number;
};

export const CameraInput: FC<CameraInputProps> = ({ onUpload, progress }) => {
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const acceptedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
  const maxFileSize = 5 * 1024 ** 2;

  const validate = (file: File) => {
    if (!acceptedTypes.includes(file.type)) {
      setError(
        `Данный формат изображений не поддерживается\nдопустимые форматы: ${acceptedTypes}`,
      );
      return false;
    }

    if (file.size > maxFileSize) {
      setError(
        `Размер файла превышает максимально допустимое значение (5МВ)\nразмер ващего файла: ${file.size / 1024 ** 2}MB`,
      );
      return false;
    }

    return true;
  };

  const handleFile = (file: File) => {
    if (!validate(file)) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => setPreviewUrl(event.target?.result as string);
    reader.readAsDataURL(file);

    onUpload(file);
  };

  const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    const files = event.target.files;

    if (!files || files.length === 0) {
      return;
    }

    const file = files[0];
    if (file.size === 0) {
      setError(
        "Доступ к камере отклонён. Разрешите использование камеры в настройках браузера.",
      );
      return;
    }

    handleFile(file);
  };

  const triggerFileInput = () => fileInputRef.current?.click();

  const clearImage = () => {
    setPreviewUrl(null);
    setError(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.drop__area} onClick={triggerFileInput}>
        <input
          key={previewUrl || "initial"}
          type="file"
          accept={acceptedTypes.join(",")}
          capture="environment"
          onChange={handleFileInput}
          className={styles.hidden}
        />

        {previewUrl ? (
          <div className={styles.wrap__preview}>
            <img src={previewUrl} alt="preview" className={styles.preview} />
            <button
              className={styles.reset__btn}
              onClick={() => {
                clearImage();
                triggerFileInput();
              }}
            >
              Загрузить другое изображение
            </button>
          </div>
        ) : (
          <>
            <DefaultImgIcon />
            <p className={styles.upload} onClick={triggerFileInput}>
              Загрузите или сделайте фото
            </p>
          </>
        )}
      </div>
      {progress > 0 && <ProgressBar progress={progress} />}
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};
