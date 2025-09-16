import { BrowserRouter } from "react-router-dom";

import { useAuth } from "../../shared/libs/AuthContext/useAuth";
import { PrivateRoutes } from "./PrivateRoutes";
import { PublicRoutes } from "./PublicRoutes";

export const Router = () => {
  const { user } = useAuth();

  return (
    <BrowserRouter>{user ? <PrivateRoutes /> : <PublicRoutes />}</BrowserRouter>
  );
};
