import { gql } from "@apollo/client";

import { PostFragment, UserFragment } from "./fragments";

export const GetUserById = gql`
  query GetUserById($id: ID!) {
    user(id: $id) {
      ...UserFragment
    }
  }
  ${UserFragment}
`;

export const GetPosts = gql`
  query GetPosts($page: Int!, $limit: Int!) {
    posts(page: $page, limit: $limit) {
      ...PostFragment
    }
  }
  ${PostFragment}
`;

export const GetPostById = gql`
  query GetPostById($id: ID!) {
    post(id: $id) {
      ...PostFragment
    }
  }
  ${PostFragment}
`;

export const GetMyPosts = gql`
  query GetMyPosts {
    myPosts {
      ...PostFragment
    }
  }
  ${PostFragment}
`;

export const GetFavoritesPosts = gql`
  query GetFavoritesPosts {
    favoritesPosts {
      ...PostFragment
    }
  }
  ${PostFragment}
`;
