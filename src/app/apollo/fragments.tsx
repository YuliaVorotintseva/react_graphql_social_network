import { gql } from "@apollo/client";

export const UserFragment = gql`
  fragment UserFragment on UserProps {
    id
    name
    email
    password
    about
    createdAt
  }
`;

export const PostFragment = gql`
    fragment PostFragment on PostProps{
        id
        title
        content
        author:{
            ...UserFragment
        }
        likes
        comments
        createdAt
        updatedAt
    }
    ${UserFragment}
`;
