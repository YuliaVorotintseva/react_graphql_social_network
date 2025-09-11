import { useState, useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { useFileUpload } from "../../../../shared/api/fetcher/useFileUpload";
import type { CreatePostRequest } from "../../../../shared/types/api-types";
import { PostCreateForm } from "./PostCreateForm/PostCreateForm";
import type { PostCreatorFormData } from "./PostCreatorFormData";
import { useCreatePost } from "../../modal/useCreatePost";

import styles from "./PostCreator.module.scss";

export const PostCreator = () => {
  const [isOpenAttentionModal, setIsOpenAttentionModal] = useState(false);
  const [hasTouchedFields, setHasTouchedFields] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { uploadFile, progress } = useFileUpload();
  const createPost = useCreatePost();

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
    formState: { touchedFields },
  } = methods;

  useEffect(() => {
    setHasTouchedFields(Object.keys(touchedFields).length > 0);
  }, [touchedFields]);

  const onSubmit = async (input: PostCreatorFormData) => {
    try {
      setError(null);
      const createdPost: CreatePostRequest = {
        ...input,
        mediaUrl,
      };
      await createPost(createdPost);
      reset(defaultValues);
    } catch (error) {
      console.log(error);
      setError("Не удалось создать пост");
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
    <div className={styles.post__creator}>
      <FormProvider {...methods}>
        <PostCreateForm
          title="Создание поста"
          progress={progress}
          onSubmit={onSubmit}
          onImgUpload={handleImgUpload}
          onReset={handleOnReset}
          onSave={handleOnSave}
          onOpenModal={() => setIsOpenAttentionModal(true)}
          isOpenAttentionModal={isOpenAttentionModal}
          hasTouchedFields={hasTouchedFields}
        />
      </FormProvider>
      {error && <span className="error">{error}</span>}
    </div>
  );
};
