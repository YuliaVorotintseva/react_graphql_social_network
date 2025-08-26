import { useMutation, useQuery } from "@apollo/client";

import { CreatePost, DeletePost } from "../../../app/apollo/mutations";
import { PostFragment } from "../../../app/apollo/fragments";
import {
  GetFavoritesPosts,
  GetMyPosts,
  GetPosts,
} from "../../../app/apollo/queries";

export const useCreatePost = () => {
  const [createPostMutation, result] = useMutation(CreatePost, {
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
  return { createPost: createPostMutation, loading: result.loading };
};

export const useDeletePost = () => {
  const [deletePostMutation] = useMutation(DeletePost, {
    update: (cache, { data }) => {
      if (data.deletePost) {
        cache.evict({ id: `Post:${data.deletePost}` });
        cache.gc();
      }
    },
  });
  return deletePostMutation;
};

export const useGetAllPosts = () =>
  useQuery(GetPosts, {
    fetchPolicy: "cache-and-network",
  });

export const useGetMyPosts = () =>
  useQuery(GetMyPosts, {
    fetchPolicy: "cache-and-network",
  });

export const useGetFavoritesPosts = () =>
  useQuery(GetFavoritesPosts, {
    fetchPolicy: "cache-and-network",
  });
