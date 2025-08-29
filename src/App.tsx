import { ApolloProvider } from "@apollo/client";

import { AuthProvider } from "./app/contexts/AuthContext/AuthProvider";
import { ThemeProvider } from "./app/contexts/ThemeContext/ThemeProvider";
import { Router } from "./app/Router";
import { client } from "./shared/api/apollo/client/ApolloClient";

const App = () => (
  <ApolloProvider client={client}>
    <AuthProvider>
      <ThemeProvider>
        <Router />
      </ThemeProvider>
    </AuthProvider>
  </ApolloProvider>
);

export default App;
