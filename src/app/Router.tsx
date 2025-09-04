import { BrowserRouter, Route, Routes } from "react-router-dom";

import { MainLayout } from "../widgets/Layout/ui/MainLayout/MainLayout";
import { LogInForm } from "../features/user/ui/LogInForm/LogInForm";
import { LogUpForm } from "../features/user/ui/LogUpForm/LogUpForm";
import { ProfilePage } from "../pages/profile/ui/ProfilePage/ProfilePage";
import { PostsPage } from "../pages/post/ui/PostsPage/PostsPage";
import { FavoritesPostsList } from "../pages/post/ui/FavoritesPosts/FavoritesPosts";
import { MyPostsList } from "../pages/post/ui/MyPosts/MyPostsList";
import { PostCreator } from "../features/post/ui/PostCreator/PostCreator";
import { ROUTES } from "../shared/config/routes";
import { useAuth } from "./contexts/AuthContext/useAuth";
import { AuthLayout } from "../widgets/Layout/ui/AuthLayout/AuthLayout";

export const Router = () => {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={ROUTES.HOME}
          element={user ? <MainLayout /> : <AuthLayout />}
        >
          {!user && (
            <>
              <Route path={ROUTES.LOGIN} element={<LogInForm />} />
              <Route path={ROUTES.LOGUP} element={<LogUpForm />} />
            </>
          )}
          {user && (
            <>
              <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
              <Route path={ROUTES.POSTS} element={<PostsPage />} />
              <Route path={ROUTES.POSTS_CREATE} element={<PostCreator />} />
              <Route path={ROUTES.FAVORITES} element={<FavoritesPostsList />} />
              <Route path={ROUTES.MY_POSTS} element={<MyPostsList />} />
            </>
          )}
          <Route path="*" element={user ? <PostsPage /> : <LogInForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
