import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

import { MainLayout } from "../widgets/Layout/ui/MainLayout/MainLayout";
import { LogInForm } from "../features/user/ui/LogInForm/LogInForm";
import { LogUpForm } from "../features/user/ui/LogUpForm/LogUpForm";
import { ProfilePage } from "../pages/profile/ui/ProfilePage/ProfilePage";
import { MainPostsPage } from "../pages/post/ui/PostsPage/MainPostsPage";
import { PostCreator } from "../features/post/ui/PostCreator/PostCreator";
import { ROUTES } from "../shared/config/routes";
import { useAuth } from "./contexts/AuthContext/useAuth";
import { AuthLayout } from "../widgets/Layout/ui/AuthLayout/AuthLayout";
import { FavoritePostsPage } from "../pages/post/ui/FavoritePostsPage/FavoritePostsPage";
import { MyPostsPage } from "../pages/post/ui/MyPostsPage/MyPostsPage";

export const Router = () => {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={ROUTES.LOGIN}
          element={
            user ? <Navigate to={ROUTES.POSTS} replace /> : <AuthLayout />
          }
        >
          <Route index element={<LogInForm />} />
        </Route>
        <Route
          path={ROUTES.LOGUP}
          element={
            user ? <Navigate to={ROUTES.POSTS} replace /> : <AuthLayout />
          }
        >
          <Route index element={<LogUpForm />} />
        </Route>
        <Route
          path={ROUTES.HOME}
          element={
            user ? <MainLayout /> : <Navigate to={ROUTES.LOGIN} replace />
          }
        >
          <Route index element={<MainPostsPage />} />
          <Route path={ROUTES.POSTS} element={<MainPostsPage />} />
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
          <Route path={ROUTES.POSTS_CREATE} element={<PostCreator />} />
          <Route path={ROUTES.FAVORITES} element={<FavoritePostsPage />} />
          <Route path={ROUTES.MY_POSTS} element={<MyPostsPage />} />
        </Route>
        <Route
          path="*"
          element={
            user ? (
              <Navigate to={ROUTES.POSTS} replace />
            ) : (
              <Navigate to={ROUTES.LOGIN} replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
};
