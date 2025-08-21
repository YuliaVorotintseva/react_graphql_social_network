import { gql } from "@apollo/client";

import { PostFragment, UserFragment } from "./fragments";

export const GetUserById = gql`
  query GetUserById($id: String) {
    user(id: $id) {
      ...UserFragment
    }
  }
  ${UserFragment}
`;

export const GetPosts = gql`
  query GetPosts($page: Int, $limit: Int) {
    posts(page: $page, limit: $limit) {
      ...PostFragment
    }
  }
  ${PostFragment}
`;

export const GetPostById = gql`
  query GetPostById($id: String) {
    post(id: $id) {
      ...PostFragment
    }
  }
  ${PostFragment}
`;

export const GetMyPosts = gql`
  query GetMyPosts {
    posts {
      ...PostFragment
    }
  }
  ${PostFragment}
`;

export const GetFavoritesPosts = gql`
  query GetFavoritesPosts {
    posts {
      ...PostFragment
    }
  }
  ${PostFragment}
`;
