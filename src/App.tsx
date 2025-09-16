import { ApolloProvider } from "@apollo/client";

import { AuthProvider } from "./shared/libs/AuthContext/AuthProvider";
import { ThemeProvider } from "./shared/libs/ThemeContext/ThemeProvider";
import { Router } from "./app/router/Router";
import { client } from "./shared/api/apollo/client/ApolloClient";
import { useServerError } from "./shared/libs/ServerErrorContext/useServerError";
import { ServerErrorProvider } from "./shared/libs/ServerErrorContext/ServerErrorProvider";
import { ServerErrorPage } from "./pages/error/ui/ServerErrorPage";

const App = () => {
  const { serverError } = useServerError();

  return (
    <AuthProvider>
      <ThemeProvider>
        {serverError ? <ServerErrorPage /> : <Router />}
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
