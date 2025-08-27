export interface UserProps {
  id: string;
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  password: string;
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
  email: string;
  password: string;
  passwordConfirm: string;
  firstName: string;
  lastName: string;
  middleName: string;
}

export interface RegistrationFirstStepData {
  email: string;
  password: string;
  passwordConfirm: string;
}

export interface RegistrationSecondStepFormData {
  firstName: string;
  lastName: string;
  middleName: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface UpdateUserData {
  name: string;
  email: string;
  about: string;
}

export interface AuthContextProps {
  user: UserProps | null;
  login: (data: LoginData) => void;
  logup: (data: RegistrationData) => void;
  update: (data: UpdateUserData) => void;
  logout: () => void;
}

export interface ThemeContextProps {
  theme: "light" | "dark";
  switchTheme: () => void;
}
