import { useState, type ComponentProps, type FC } from "react";

import { UpIcon } from "../../../../assets/icons/UpIcon";
import { DownIcon } from "../../../../assets/icons/DownIcon";

import styles from "../IconButton.module.scss";

export interface DropdownButtonProps extends ComponentProps<"button"> {
  onSwitchProps: () => void;
}

export const DropdownButton: FC<DropdownButtonProps> = ({ onSwitchProps }) => {
  const [isShowDetails, setIsShowDetails] = useState(false);

  const handleOnClick = () => {
    setIsShowDetails(!isShowDetails);
    onSwitchProps();
  };

  return (
    <button onClick={handleOnClick} className={styles.icon__btn}>
      {isShowDetails ? <UpIcon /> : <DownIcon />}
    </button>
  );
};
