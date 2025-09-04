import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FC,
} from "react";

import { useGetClassName } from "../../../hooks/useGetClassName";

import styles from "./DragAndDropImgInput.module.scss";

export type DropAndUploadImgInputProps = {
  onUpload: (file: File) => void;
};

export const DragAndDropImgInput: FC<DropAndUploadImgInputProps> = ({
  onUpload,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const getClassName = useGetClassName(styles);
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

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();

    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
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
        className={getClassName("drop__area")}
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
            <svg
              width="54"
              height="42"
              viewBox="0 0 54 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M0 5.71875C0 2.56037 2.56037 0 5.71875 0H47.6562C50.8146 0 53.375 2.56037 53.375 5.71875V36.2188C53.375 39.3771 50.8146 41.9375 47.6562 41.9375H5.71875C2.56037 41.9375 0 39.3771 0 36.2188V5.71875ZM3.8125 31.2896V36.2188C3.8125 37.2715 4.66596 38.125 5.71875 38.125H47.6562C48.709 38.125 49.5625 37.2715 49.5625 36.2188V31.2896L42.7271 24.4542C41.2382 22.9653 38.8243 22.9653 37.3354 24.4542L35.1021 26.6875L37.5667 29.1521C38.3111 29.8965 38.3111 31.1035 37.5667 31.8479C36.8222 32.5924 35.6153 32.5924 34.8708 31.8479L21.7583 18.7354C20.2695 17.2466 17.8555 17.2466 16.3667 18.7354L3.8125 31.2896ZM29.5469 11.4375C29.5469 9.85831 30.8271 8.57812 32.4062 8.57812C33.9854 8.57812 35.2656 9.85831 35.2656 11.4375C35.2656 13.0167 33.9854 14.2969 32.4062 14.2969C30.8271 14.2969 29.5469 13.0167 29.5469 11.4375Z"
                fill="#EE683E"
              />
            </svg>
            <p className={getClassName("info")}>
              Перетащите фото сюда или{" "}
              <span
                className={getClassName("upload")}
                onClick={triggerFileInput}
              >
                выберите фото с вашего компьютера
              </span>
            </p>
          </>
        )}
      </div>

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};
