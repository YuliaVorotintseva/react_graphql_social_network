import { gql } from "@apollo/client";

import { PostFragment, UserFragment } from "./fragments";

export const LogUpUser = gql`
  mutation LogUpUser($registrationData: RegistrationInput!) {
    logup(registrationData: $registrationData) {
      user {
        ...UserFragment
      }
      token
    }
  }
  ${UserFragment}
`;

export const LogInUser = gql`
  mutation LogInUser($loginData: LoginInput!) {
    login(loginData: $loginData) {
      user {
        ...UserFragment
      }
      token
    }
  }
  ${UserFragment}
`;

export const UpdateUser = gql`
  mutation UpdateUser($updateData: UpdateUserInput!) {
    update(updateData: $updateData) {
      user {
        ...UserFragment
      }
    }
  }
  ${UserFragment}
`;

export const CreatePost = gql`
  mutation CreatePost($postData: PostInput!) {
    create(postData: $postData) {
      post {
        ...PostFragment
      }
    }
  }
  ${PostFragment}
`;

export const DeletePost = gql`
  mutation DeletePost($id: ID!) {
    delete(id: $id)
  }
`;
