export interface UserProps {
  id: string;
  name: string;
  email: string;
  about: string;
  createdAt: string;
}

export interface CommentProps {
  id: string;
  content: string;
  author: UserProps;
  likes: number;
  createdAt: string;
  updatedAt: string;
}

export interface PostProps {
  id: string;
  title: string;
  content: string;
  author: UserProps;
  likes: number;
  comments: Array<CommentProps>;
  createdAt: string;
  updatedAt: string;
}

export interface RegistrationData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthContext {
  user: UserProps | null;
  login: (data: LoginData) => void;
  logup: (data: RegistrationData) => void;
  logout: () => void;
}

export interface ThemeContext {
  theme: "light" | "dark";
  switchTheme: () => void;
}
