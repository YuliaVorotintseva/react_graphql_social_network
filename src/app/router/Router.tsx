import { BrowserRouter } from "react-router-dom";

import { LocalStorageService } from "../../shared/services/LocalStorageService";
import { PrivateRoutes } from "./PrivateRoutes";
import { PublicRoutes } from "./PublicRoutes";

export const Router = () => (
  <BrowserRouter>
    {LocalStorageService.getToken() ? <PrivateRoutes /> : <PublicRoutes />}
  </BrowserRouter>
);
