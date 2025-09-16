import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FC,
} from "react";

import { ProgressBar } from "../progressBar/ProgressBar";
import { DefaultImgIcon } from "../../../assets/icons/DefaultImgIcon";

import styles from "./DragAndDropImgInput.module.scss";

const MAX_FILE_SIZE = 5 * 1024 ** 2;

export type DropAndUploadImgInputProps = {
  onUpload: (file: File) => void;
  progress: number;
};

export const DragAndDropImgInput: FC<DropAndUploadImgInputProps> = ({
  onUpload,
  progress,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const acceptedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];

  const validate = (file: File) => {
    if (!acceptedTypes.includes(file.type)) {
      setError(
        `Данный формат изображений не поддерживается\nдопустимые форматы: ${acceptedTypes}`,
      );
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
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

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();

    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    const files = event.target.files;

    if (files && files.length > 0) {
      handleFile(files[0]);
    }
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
      <div
        className={styles.drop__area}
        onDragOver={(event) => event.preventDefault()}
        onDragEnter={(event) => event.preventDefault()}
        onDrop={handleDrop}
        onClick={!previewUrl ? triggerFileInput : undefined}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={acceptedTypes.join(",")}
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
            <p className={styles.info}>
              Перетащите фото сюда или{" "}
              <span className={styles.upload} onClick={triggerFileInput}>
                выберите фото с вашего компьютера
              </span>
            </p>
          </>
        )}
      </div>
      {progress > 0 && <ProgressBar progress={progress} />}
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};
