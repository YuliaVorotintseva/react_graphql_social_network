import { IconButton } from "../../../../../shared/ui/buttons/icons/icon/IconButton";
import { CloseIcon } from "../../../../../shared/assets/icons/CloseIcon";
import { ShareIcon } from "../../../../../shared/assets/icons/ShareIcon";
import { DeleteIcon } from "../../../../../shared/assets/icons/DeleteIcon";
import { EditIcon } from "../../../../../shared/assets/icons/EditIcon";

import styles from "../PostCard.module.scss";

type HeaderBtnsProps = {
  isDescriptionExpanded: boolean;
  onClose: () => void;
  onShare: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export const getHeaderBtns = ({
  isDescriptionExpanded,
  onClose,
  onShare,
  onEdit,
  onDelete,
}: HeaderBtnsProps) => {
  if (isDescriptionExpanded) {
    return (
      <div className={styles.header__btns}>
        <IconButton svgIcon={<CloseIcon />} onClick={onClose} />
      </div>
    );
  } else if (window.location.pathname === "/myposts") {
    return (
      <div className={styles.header__btns}>
        <IconButton svgIcon={<ShareIcon />} onClick={onShare} />
        <IconButton svgIcon={<DeleteIcon />} onClick={onDelete} />
        <IconButton svgIcon={<EditIcon />} onClick={onEdit} />
      </div>
    );
  }
};
