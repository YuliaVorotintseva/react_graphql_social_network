import type { FC } from "react";
import { useFormContext } from "react-hook-form";

import type { PostCreatorFormData } from "../PostCreatorFormData";
import { Button } from "../../../../../shared/ui/buttons/primary/Button";
import { TextController } from "../../../../../shared/ui/inputs/default/TextController/TextController";
import { DragAndDropImgInput } from "../../../../../shared/ui/inputs/dragAndDrop/DragAndDropImgInput";
import { CloseAttentionModal } from "../../../../../shared/ui/modals/CloseAttentionModal/CloseAttentionModal";

import styles from "./PostCreateForm.module.scss";
import { CameraInput } from "../../../../../shared/ui/inputs/camera/CameraInput";

type PostCreateFormProps = {
  title: string;
  progress: number;
  onSubmit: (input: PostCreatorFormData) => void;
  onImgUpload: (file: File) => void;
  onReset: () => void;
  onSave: () => void;
  onOpenModal: () => void;
  isOpenAttentionModal: boolean;
  hasTouchedFields: boolean;
};

export const PostCreateForm: FC<PostCreateFormProps> = ({
  title,
  progress = 0,
  onSubmit,
  onImgUpload,
  isOpenAttentionModal,
  onReset,
  onSave,
  onOpenModal,
  hasTouchedFields,
}) => {
  const { control, handleSubmit } = useFormContext<PostCreatorFormData>();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <h2 className={styles.post__info}>{title}</h2>
      <div className={styles.form__inputs}>
        <TextController
          name="title"
          control={control}
          placeholder="Придумайте название для своего поста"
          description="Заголовок"
        />
        <DragAndDropImgInput onUpload={onImgUpload} progress={progress} />
        <CameraInput onUpload={onImgUpload} progress={progress} />
        <TextController
          name="description"
          control={control}
          placeholder="Придумайте описание для своего поста"
          description="Описание"
        />
      </div>
      <div className={styles.post__btns}>
        <Button
          type="button"
          variant="secondary"
          content="Отменить"
          disabled={!hasTouchedFields}
          onClick={onOpenModal}
        />
        <Button content="Сохранить" disabled={!hasTouchedFields} />
      </div>
      {isOpenAttentionModal && (
        <CloseAttentionModal onReset={onReset} onSave={onSave} />
      )}
    </form>
  );
};
