import { useState, useEffect, type FC } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";

import {
  useCreatePostMutation,
  type CreatePostRequest,
} from "../../../../shared/types/api-types";
import { LinkToAnyPage } from "../../../../shared/ui/links/LinkToAnyPage/LinkToAnyPage";
import { useFileUpload } from "../../../../shared/api/fetcher/useFileUpload";
import { PostCreateForm } from "./PostCreateForm/PostCreateForm";
import type { PostCreatorFormData } from "./PostCreatorFormData";
import { Alert } from "../../../../shared/ui/alerts/Alert";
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
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createPostMutation] = useCreatePostMutation();
  const { uploadFile, progress } = useFileUpload();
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

  const handleNavigate = () => navigate(ROUTES.MY_POSTS, { replace: true });

  const onSubmit = async (formData: PostCreatorFormData) => {
    try {
      setError(null);
      const input: CreatePostRequest = {
        ...formData,
        mediaUrl,
      };
      const { data } = await createPostMutation({ variables: { input } });

      if (!data) {
        throw new Error("Creation failed: no data received");
      }

      reset(state.defaultValues);
      handleNavigate();
      setIsOpenAlert(true);
    } catch (error: unknown) {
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

  const handleAlertOnClick = () => setIsOpenAlert(false);

  return (
    <>
      <LinkToAnyPage content="Мои посты" onClick={handleNavigate} />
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
      {isOpenAlert && (
        <Alert
          text="Пост был успешно создан."
          isSuccess={true}
          onClick={handleAlertOnClick}
        />
      )}
    </>
  );
};
