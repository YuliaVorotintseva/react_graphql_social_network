import { DeleteIcon } from "../../../../../shared/assets/icons/DeleteIcon";
import { EditIcon } from "../../../../../shared/assets/icons/EditIcon";
import { EmptyLikeIcon } from "../../../../../shared/assets/icons/EmptyLikeIcon";
import { LikeIcon } from "../../../../../shared/assets/icons/LikeIcon";
import { ShareIcon } from "../../../../../shared/assets/icons/ShareIcon";
import { IconButton } from "../../../../../shared/ui/buttons/icons/icon/IconButton";

import styles from "../PostCard.module.scss";

type FooterBtnsProps = {
  isDescriptionExpanded: boolean;
  isLiked: boolean;
  onLike: () => void;
  onShare: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

const path = window.location.pathname;

export const getFooterBtns = ({
  isDescriptionExpanded,
  isLiked,
  onLike,
  onShare,
  onEdit,
  onDelete,
}: FooterBtnsProps) => {
  if (path === "/myposts" && isDescriptionExpanded) {
    return (
      <div className={styles.card__footer}>
        <IconButton svgIcon={<ShareIcon />} onClick={onShare} />
        <IconButton svgIcon={<DeleteIcon />} onClick={onDelete} />
        <IconButton svgIcon={<EditIcon />} onClick={onEdit} />
      </div>
    );
  }
  if (path === "/posts" || path === "/favorites") {
    return (
      <div className={styles.card__footer}>
        <IconButton
          svgIcon={isLiked ? <LikeIcon /> : <EmptyLikeIcon />}
          onClick={onLike}
        />
        <IconButton svgIcon={<ShareIcon />} onClick={onShare} />
      </div>
    );
  }
};
