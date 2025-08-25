import { useMutation } from "@apollo/client";
import { Controller, useForm } from "react-hook-form";

import { CreatePost } from "../../../../app/apollo/mutations";
import { PostFragment } from "../../../../app/apollo/fragments";

import styles from "./PostCreator.module.scss";

type CreatePostFormData = {
  title: string;
  content: string;
};

export const PostCreator = () => {
  const {
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePostFormData>();

  const [createPostMutation, { loading }] = useMutation(CreatePost, {
    update: (cache, { data }) => {
      if (data.createPost) {
        cache.modify({
          fields: {
            posts: (existingPosts = []) => {
              const newPostRef = cache.writeFragment({
                data: data.createPost,
                fragment: PostFragment,
              });
              return [newPostRef, ...existingPosts];
            },
          },
        });
      }
    },
  });

  const onSubmit = async (data: CreatePostFormData) => {
    try {
      await createPostMutation({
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
              <input
                {...field}
                placeholder="Write title here"
                disabled={loading}
              />
              {errors.title && (
                <span className={styles.form__error_msg}>
                  {errors.title.message}
                </span>
              )}
            </>
          )}
        />
        <Controller
          name="content"
          control={control}
          rules={{
            required: "Content is required",
            validate: (value) =>
              value.trim().length > 0 ||
              "Content cannot be empty or just spaces",
          }}
          render={({ field }) => (
            <>
              <textarea
                {...field}
                placeholder="Write content here"
                rows={5}
                disabled={loading}
              />
              {errors.content && (
                <span className={styles.form__error_msg}>
                  {errors.content.message}
                </span>
              )}
            </>
          )}
        />
        <button
          type="submit"
          disabled={loading}
          className={styles.form__btn_submit}
        >
          Save post
        </button>
      </form>
    </div>
  );
};
