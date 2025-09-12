import type { FC } from "react";

import { IconButton } from "../../../../shared/ui/buttons/icons/icon/IconButton";
import { VectorIcon } from "../../../../shared/assets/icons/VectorIcon";

import styles from "./LinkToAnyPage.module.scss";

type LinkToAnyPageProps = {
  content: string;
  onClick: () => void;
};

export const LinkToAnyPage: FC<LinkToAnyPageProps> = ({ content, onClick }) => (
  <div className={styles.link__to}>
    <IconButton svgIcon={<VectorIcon />} onClick={onClick} />
    <span>{content}</span>
  </div>
);
