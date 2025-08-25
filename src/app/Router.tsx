import { BrowserRouter, Route, Routes } from "react-router-dom";

import { MainLayout } from "../widgets/Layout/ui/MainLayout/MainLayout";
import { LogInPage } from "../pages/login/ui/LogInPage/LogInPage";
import { LogUpPage } from "../pages/logup/ui/LogUpPage/LogUpPage";
import { ProfilePage } from "../pages/profile/ui/Page/Page";
import { PostsPage } from "../pages/post/ui/PostsPage/PostsPage";
import { FavoritesPostsList } from "../pages/post/ui/FavoritesPosts/FavoritesPosts";
import { MyPostsList } from "../pages/post/ui/MyPosts/MyPostsList";
import { PostCreator } from "../pages/post/ui/PostCreator/PostCreator";
import { ProfileEditor } from "../pages/profile/ui/ProfileEditor/ProfileEditorPage";
import { ROUTES } from "../shared/routes";

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.HOME} element={<MainLayout />}>
          <Route index element={<LogInPage />} />
          <Route path={ROUTES.LOGIN} element={<LogInPage />} />
          <Route path={ROUTES.LOGUP} element={<LogUpPage />} />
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
