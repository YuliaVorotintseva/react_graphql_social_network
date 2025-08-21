import { BrowserRouter, Route, Routes } from "react-router-dom";

import { MainLayout } from "../widgets/Layout/ui/MainLayout/MainLayout";
import { LogInPage } from "../pages/login/ui/Page/Page";
import { LogUpPage } from "../pages/logup/ui/Page/Page";
import { ProfilePage } from "../pages/profile/ui/Page/Page";
import { PostsPage } from "../pages/post/ui/PostsPage/PostsPage";
import { FavoritesPostsList } from "../pages/post/ui/FavoritesPosts/FavoritesPosts";
import { MyPostsList } from "../pages/post/ui/MyPosts/MyPostsList";
import { PostCreator } from "../pages/post/ui/PostCreator/PostCreator";
import { ProfileEditor } from "../pages/profile/ui/ProfileEditor/ProfileEditorPage";

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<LogInPage />} />
          <Route path="/login" element={<LogInPage />} />
          <Route path="/logup" element={<LogUpPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/profile/edit" element={<ProfileEditor />} />
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/posts/create" element={<PostCreator />} />
          <Route path="/favorites" element={<FavoritesPostsList />} />
          <Route path="/myposts" element={<MyPostsList />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
