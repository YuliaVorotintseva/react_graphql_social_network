import { ApolloProvider } from "@apollo/client";

import { AuthProvider } from "./app/contexts/AuthContext/AuthProvider";
import { ThemeProvider } from "./app/contexts/ThemeContext/ThemeProvider";
import { Router } from "./app/Router";
import { client } from "./shared/api/apollo/client/ApolloClient";
import { ServerErrorLayout } from "./widgets/Layout/ui/ServerErrorLayout/ServerErrorLayout";
import { useServerError } from "./app/contexts/ServerErrorContext/useServerError";
import { ServerErrorProvider } from "./app/contexts/ServerErrorContext/ServerErrorProvider";

const App = () => {
  const { serverError } = useServerError();

  return (
    <AuthProvider>
      <ThemeProvider>
        {serverError ? <ServerErrorLayout /> : <Router />}
      </ThemeProvider>
    </AuthProvider>
  );
};

const AppWrapper = () => {
  return (
    <ApolloProvider client={client}>
      <ServerErrorProvider>
        <App />
      </ServerErrorProvider>
    </ApolloProvider>
  );
};

export default AppWrapper;
