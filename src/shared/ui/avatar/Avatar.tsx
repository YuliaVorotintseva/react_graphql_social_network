import type { FC } from "react";

import styles from "./Avatar.module.scss";

type AvatarProps = {
  avatarUrl: string | undefined | null;
  format?: "header" | "post" | "profile";
};

const defaultAvatarUrl = "src/shared/images/default_avatar.svg";

export const Avatar: FC<AvatarProps> = ({ avatarUrl, format = "header" }) => (
  <img
    src={avatarUrl || defaultAvatarUrl}
    alt="avatar"
    className={`${styles.avatar} ${styles[format]}`}
  />
);
