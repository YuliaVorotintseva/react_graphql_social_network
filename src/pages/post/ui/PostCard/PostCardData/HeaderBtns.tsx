import { useLocation } from "react-router-dom";

import { IconButton } from "../../../../../shared/ui/buttons/icons/icon/IconButton";
import { CloseIcon } from "../../../../../shared/assets/icons/CloseIcon";
import { ShareIcon } from "../../../../../shared/assets/icons/ShareIcon";
import { DeleteIcon } from "../../../../../shared/assets/icons/DeleteIcon";
import { EditIcon } from "../../../../../shared/assets/icons/EditIcon";
import { ROUTES } from "../../../../../shared/config/routes";

import styles from "../PostCard.module.scss";

type HeaderBtnsProps = {
  isDescriptionExpanded: boolean;
  onClose: () => void;
  onShare: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export const HeaderBtns = (props: HeaderBtnsProps) => {
  const location = useLocation();

  if (props.isDescriptionExpanded) {
    return (
      <div className={styles.header__btns}>
        <IconButton svgIcon={<CloseIcon />} onClick={props.onClose} />
      </div>
    );
  } else if (location.pathname === ROUTES.MY_POSTS) {
    return (
      <div className={styles.header__btns}>
        <IconButton svgIcon={<ShareIcon />} onClick={props.onShare} />
        <IconButton svgIcon={<DeleteIcon />} onClick={props.onDelete} />
        <IconButton svgIcon={<EditIcon />} onClick={props.onEdit} />
      </div>
    );
  }
};
