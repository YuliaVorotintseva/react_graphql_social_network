import {
  ApolloClient,
  createHttpLink,
  from,
  InMemoryCache,
} from "@apollo/client";

import { REQUEST_URL } from "../../../config/env";
import { authLink } from "../links/authLink";
import { errorLink } from "../links/errorLink";

const httpLink = createHttpLink({
  uri: `${REQUEST_URL}graphql`,
});

const cache = new InMemoryCache();

export const client = new ApolloClient({
  cache: cache,
  link: from([authLink, errorLink, httpLink]),
  clientAwareness: {
    name: "social_network_react_task3",
  },
  queryDeduplication: false,
  defaultOptions: {
    watchQuery: {
      fetchPolicy: "cache-and-network",
    },
  },
});
