import { useLocation } from "react-router-dom";

import { DeleteIcon } from "../../../../../shared/assets/icons/DeleteIcon";
import { EditIcon } from "../../../../../shared/assets/icons/EditIcon";
import { EmptyLikeIcon } from "../../../../../shared/assets/icons/EmptyLikeIcon";
import { LikeIcon } from "../../../../../shared/assets/icons/LikeIcon";
import { ShareIcon } from "../../../../../shared/assets/icons/ShareIcon";
import { IconButton } from "../../../../../shared/ui/buttons/icons/icon/IconButton";
import { ROUTES } from "../../../../../shared/config/routes";

import styles from "../PostCard.module.scss";

type FooterBtnsProps = {
  isDescriptionExpanded: boolean;
  isLiked: boolean;
  onLike: () => void;
  onShare: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export const FooterBtns = (props: FooterBtnsProps) => {
  const location = useLocation();

  if (location.pathname === ROUTES.MY_POSTS && props.isDescriptionExpanded) {
    return (
      <div className={styles.card__footer}>
        <IconButton svgIcon={<ShareIcon />} onClick={props.onShare} />
        <IconButton svgIcon={<DeleteIcon />} onClick={props.onDelete} />
        <IconButton svgIcon={<EditIcon />} onClick={props.onEdit} />
      </div>
    );
  }
  if (
    location.pathname === ROUTES.POSTS ||
    location.pathname === ROUTES.FAVORITES
  ) {
    return (
      <div className={styles.card__footer}>
        <IconButton
          svgIcon={props.isLiked ? <LikeIcon /> : <EmptyLikeIcon />}
          onClick={props.onLike}
        />
        <IconButton svgIcon={<ShareIcon />} onClick={props.onShare} />
      </div>
    );
  }
};
