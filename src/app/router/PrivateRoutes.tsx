import { Route, Routes } from "react-router-dom";

import { MainLayout } from "../../widgets/Layout/ui/MainLayout/MainLayout";
import { MainPostsPage } from "../../pages/post/ui/PostsPage/MainPostsPage";
import { ProfilePage } from "../../pages/profile/ui/ProfilePage/ProfilePage";
import { PostCreator } from "../../features/post/ui/PostCreator/PostCreator";
import { FavoritePostsPage } from "../../pages/post/ui/FavoritePostsPage/FavoritePostsPage";
import { MyPostsPage } from "../../pages/post/ui/MyPostsPage/MyPostsPage";
import { ROUTES } from "../../shared/config/routes";

export const PrivateRoutes = () => (
  <Routes>
    <Route path={ROUTES.HOME} element={<MainLayout />}>
      <Route index element={<MainPostsPage />} />
      <Route path={ROUTES.POSTS} element={<MainPostsPage />} />
      <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
      <Route path={ROUTES.POSTS_CREATE} element={<PostCreator />} />
      <Route path={ROUTES.FAVORITES} element={<FavoritePostsPage />} />
      <Route path={ROUTES.MY_POSTS} element={<MyPostsPage />} />
    </Route>
  </Routes>
);
