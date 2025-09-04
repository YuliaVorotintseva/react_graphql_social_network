import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { CloseAttentionModal } from "../../../../shared/ui/modals/CloseAttentionModal/CloseAttentionModal";
import { TextController } from "../../../../shared/components/controllers/TextController/TextController";
import { DragAndDropImgInput } from "../../../../shared/ui/inputs/dragAndDrop/DragAndDropImgInput";
import { useFileUpload } from "../../../../shared/api/fetcher/useFileUpload";
import type { CreatePostRequest } from "../../../../shared/types/api-types";
import { useGetClassName } from "../../../../shared/hooks/useGetClassName";
import { Button } from "../../../../shared/ui/buttons/primary/Button";
import { useCreate } from "../../api/useCreate";

import styles from "./PostCreator.module.scss";

export type PostCreatorFormData = {
  title: string;
  description: string;
};

export const PostCreator = () => {
  const [isOpenAttentionModal, setIsOpenAttentionModal] = useState(false);
  const getClassName = useGetClassName(styles);
  const { uploadFile } = useFileUpload();
  const createPost = useCreate();

  const defaultValues: PostCreatorFormData = {
    title: "",
    description: "",
  };
  const defaultMediaUrl = "http://localhost:5173/src/shared/icons/img.svg";
  const [mediaUrl, setMediaUrl] = useState<string>(defaultMediaUrl);
  const methods = useForm<PostCreatorFormData>({
    defaultValues,
    mode: "onChange",
  });
  const {
    handleSubmit,
    reset,
    control,
    formState: { isDirty },
  } = methods;

  const onSubmit = async (input: PostCreatorFormData) => {
    try {
      const createdPost: CreatePostRequest = {
        ...input,
        mediaUrl,
      };
      await createPost(createdPost);
      reset(defaultValues);
    } catch (error) {
      console.log(error);
    }
  };

  const handleImgUpload = async (file: File) => {
    const response = await uploadFile(file, "POSTS");
    setMediaUrl(response || defaultMediaUrl);
  };

  const handleOnReset = () => {
    reset(defaultValues);
    setIsOpenAttentionModal(false);
  };

  const handleOnSave = () => {
    handleSubmit(onSubmit)();
    setIsOpenAttentionModal(false);
  };

  return (
    <div className={getClassName("post__creator")}>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <h2 className={getClassName("post__h2")}>Создание поста</h2>
          <div className={styles.form__inputs}>
            <TextController
              name="title"
              control={control}
              placeholder="Придумайте название для своего поста"
              description="Заголовок"
            />
            <DragAndDropImgInput onUpload={handleImgUpload} />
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
              isPrimary={false}
              content="Отменить"
              disabled={!isDirty}
              onClick={() => setIsOpenAttentionModal(true)}
            />
            <Button content="Сохранить" disabled={!isDirty} />
          </div>
          {isOpenAttentionModal && (
            <CloseAttentionModal
              onReset={handleOnReset}
              onSave={handleOnSave}
            />
          )}
        </form>
      </FormProvider>
    </div>
  );
};
