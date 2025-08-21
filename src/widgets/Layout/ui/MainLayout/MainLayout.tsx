import { Outlet } from "react-router-dom";

import { Header } from "../../../../pages/header/ui/Header/Header";

export const MainLayout = () => (
  <>
    <Header />
    <Outlet />
  </>
);
