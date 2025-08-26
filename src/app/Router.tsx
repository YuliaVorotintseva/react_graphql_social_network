import { BrowserRouter, Route, Routes } from "react-router-dom";

import { MainLayout } from "../widgets/Layout/ui/MainLayout/MainLayout";
import { LogInForm } from "../widgets/Layout/ui/AuthLayout/LogInForm/LogInForm";
import { LogUpForm } from "../widgets/Layout/ui/AuthLayout/LogUpForm/LogUpForm";
import { ProfilePage } from "../pages/profile/ui/Page/Page";
import { PostsPage } from "../pages/post/ui/PostsPage/PostsPage";
import { FavoritesPostsList } from "../pages/post/ui/FavoritesPosts/FavoritesPosts";
import { MyPostsList } from "../pages/post/ui/MyPosts/MyPostsList";
import { PostCreator } from "../pages/post/ui/PostCreator/PostCreator";
import { ProfileEditor } from "../pages/profile/ui/ProfileEditor/ProfileEditorPage";
import { ROUTES } from "../shared/routes";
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
          <Route path={ROUTES.LOGIN} element={<LogInForm />} />
          <Route path={ROUTES.LOGUP} element={<LogUpForm />} />
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
          <Route path={ROUTES.PROFILE_EDIT} element={<ProfileEditor />} />
          <Route path={ROUTES.POSTS} element={<PostsPage />} />
          <Route path={ROUTES.POSTS_CREATE} element={<PostCreator />} />
          <Route path={ROUTES.FAVORITES} element={<FavoritesPostsList />} />
          <Route path={ROUTES.MY_POSTS} element={<MyPostsList />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
