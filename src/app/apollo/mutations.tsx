import { gql } from "@apollo/client";

import { PostFragment, UserFragment } from "./fragments";

export const LogUpUser = gql`
  mutation LogUpUser($registrationData: RegistrationData!) {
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
  mutation LogInUser($loginData: LoginData!) {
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
  mutation UpdateUser($updateData: UpdateUserData!) {
    update(updateData: $updateData) {
      user {
        ...UserFragment
      }
    }
  }
  ${UserFragment}
`;

export const CreatePost = gql`
  mutation CreatePost($postData: PostProps!) {
    create(postData: $postData) {
      post {
        ...PostFragment
      }
    }
  }
  ${PostFragment}
`;

export const DeletePost = gql`
  mutation DeletePost($id: Int) {
    delete(id: $id)
  }
`;
