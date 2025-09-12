import { BrowserRouter, Route, Routes } from "react-router-dom";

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
import { ServerErrorLayout } from "../widgets/Layout/ui/ServerErrorLayout/ServerErrorLayout";

export const Router = () => {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {!user && (
          <Route path={ROUTES.HOME} element={<AuthLayout />}>
            <Route index element={<LogInForm />} />
            <Route path={ROUTES.LOGIN} element={<LogInForm />} />
            <Route path={ROUTES.LOGUP} element={<LogUpForm />} />
          </Route>
        )}
        {user && (
          <Route path={ROUTES.HOME} element={<MainLayout />}>
            <Route index element={<MainPostsPage />} />
            <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
            <Route path={ROUTES.POSTS} element={<MainPostsPage />} />
            <Route path={ROUTES.POSTS_CREATE} element={<PostCreator />} />
            <Route path={ROUTES.FAVORITES} element={<FavoritePostsPage />} />
            <Route path={ROUTES.MY_POSTS} element={<MyPostsPage />} />
          </Route>
        )}
        <Route path="*" element={<ServerErrorLayout />} />
      </Routes>
    </BrowserRouter>
  );
};
