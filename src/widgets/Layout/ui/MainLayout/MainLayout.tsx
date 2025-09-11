import { Outlet } from "react-router-dom";

import { Header } from "./ui/header/ui/Header/Header";

import styles from "./MainLayout.module.scss";

export const MainLayout = () => (
  <>
    <Header />
    <main className={styles.main}>
      <Outlet />
    </main>
  </>
);
