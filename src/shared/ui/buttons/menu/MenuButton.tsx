import { type FC } from "react";

import { MenuIcon } from "../../../assets/icons/MenuIcon";

import styles from "./MenuButton.module.scss";

type MenuButtonProps = {
  onClick: () => void;
};

export const MenuButton: FC<MenuButtonProps> = ({ onClick }) => (
  <button className={styles.menu} onClick={onClick}>
    <MenuIcon />
  </button>
);
