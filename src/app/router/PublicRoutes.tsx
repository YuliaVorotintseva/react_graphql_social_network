import { Route, Routes } from "react-router-dom";

import { AuthLayout } from "../../widgets/Layout/ui/AuthLayout/AuthLayout";
import { LogInForm } from "../../features/user/ui/LogInForm/LogInForm";
import { LogUpForm } from "../../features/user/ui/LogUpForm/LogUpForm";
import { ROUTES } from "../../shared/config/routes";

export const PublicRoutes = () => (
  <Routes>
    <Route path={ROUTES.HOME} element={<AuthLayout />}>
      <Route path={ROUTES.LOGIN} element={<LogInForm />} />
      <Route path={ROUTES.LOGUP} element={<LogUpForm />} />
    </Route>
  </Routes>
);
