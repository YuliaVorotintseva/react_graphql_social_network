import { Controller, useForm } from "react-hook-form";

import styles from "./PostCreator.module.scss";
import {
  useCreatePostMutation,
  type CreatePostRequest,
} from "../../../../__generated__/types";

type CreatePostFormData = {
  title: string;
  description: string;
  mediaUrl: string | "";
};

export const PostCreator = () => {
  const {
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePostFormData>();
  const [createPost] = useCreatePostMutation();

  const onSubmit = async (data: CreatePostRequest) => {
    try {
      await createPost({
        variables: {
          input: data,
        },
      });
      reset();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={styles.post__creator}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="title"
          control={control}
          rules={{
            required: "Title is required",
            validate: (value) =>
              value.trim().length > 0 || "Title cannot be empty or just spaces",
          }}
          render={({ field }) => (
            <>
              <input {...field} placeholder="Write title here" />
              {errors.title && (
                <span className={styles.form__error_msg}>
                  {errors.title.message}
                </span>
              )}
            </>
          )}
        />
        <Controller
          name="description"
          control={control}
          rules={{
            required: "Content is required",
            validate: (value) =>
              value.trim().length > 0 ||
              "Content cannot be empty or just spaces",
          }}
          render={({ field }) => (
            <>
              <textarea {...field} placeholder="Write content here" rows={5} />
              {errors.description && (
                <span className={styles.form__error_msg}>
                  {errors.description.message}
                </span>
              )}
            </>
          )}
        />
        <button type="submit" className={styles.form__btn_submit}>
          Save post
        </button>
      </form>
    </div>
  );
};
