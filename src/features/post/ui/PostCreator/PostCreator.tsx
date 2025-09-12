import { useState, useEffect, type FC } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";

import { LinkToAnyPage } from "../../../../shared/ui/links/LinkToAnyPage/LinkToAnyPage";
import { useFileUpload } from "../../../../shared/api/fetcher/useFileUpload";
import type { CreatePostRequest } from "../../../../shared/types/api-types";
import { PostCreateForm } from "./PostCreateForm/PostCreateForm";
import type { PostCreatorFormData } from "./PostCreatorFormData";
import { useCreatePost } from "../../modal/useCreatePost";
import { ROUTES } from "../../../../shared/config/routes";

import styles from "./PostCreator.module.scss";

export type PostCreatorProps = {
  defaultValues: PostCreatorFormData;
  defaultMediaUrl: string;
  title: string;
};

export const PostCreator: FC = () => {
  const [isOpenAttentionModal, setIsOpenAttentionModal] = useState(false);
  const [hasTouchedFields, setHasTouchedFields] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { uploadFile, progress } = useFileUpload();
  const createPost = useCreatePost();
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as PostCreatorProps;
  const [mediaUrl, setMediaUrl] = useState<string>(state.defaultMediaUrl);

  const methods = useForm<PostCreatorFormData>({
    defaultValues: state.defaultValues,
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
      reset(state.defaultValues);
    } catch (error) {
      console.log(error);
      setError("Не удалось создать пост");
    }
  };

  const handleImgUpload = async (file: File) => {
    const response = await uploadFile(file, "POSTS");
    setMediaUrl(response || state.defaultMediaUrl);
  };

  const handleOnReset = () => {
    reset(state.defaultValues);
    setIsOpenAttentionModal(false);
  };

  const handleOnSave = () => {
    handleSubmit(onSubmit)();
    setIsOpenAttentionModal(false);
  };

  return (
    <>
      <LinkToAnyPage
        content="Мои посты"
        onClick={() => navigate(ROUTES.MY_POSTS, { replace: true })}
      />
      <div className={styles.post__creator}>
        <FormProvider {...methods}>
          <PostCreateForm
            title={state.title}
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
    </>
  );
};
