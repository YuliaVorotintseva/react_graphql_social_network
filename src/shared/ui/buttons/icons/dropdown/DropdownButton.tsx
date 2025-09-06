import { useState, type ComponentProps, type FC } from "react";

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
      {isShowDetails ? (
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.76983 5.79062C9.47125 6.07772 8.99647 6.06841 8.70937 5.76983L5 1.83208L1.29062 5.76983C1.00353 6.06841 0.528747 6.07772 0.230167 5.79062C-0.0684109 5.50353 -0.0777207 5.02875 0.209374 4.73017L4.45937 0.230167C4.60078 0.0831084 4.79599 -9.75562e-07 5 -9.93398e-07C5.20401 -1.01123e-06 5.39922 0.0831084 5.54062 0.230167L9.79062 4.73017C10.0777 5.02875 10.0684 5.50353 9.76983 5.79062Z"
            fill="#101010"
          />
        </svg>
      ) : (
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0.230169 0.209376C0.528748 -0.0777189 1.00353 -0.0684095 1.29063 0.230169L5 4.16792L8.70938 0.230169C8.99647 -0.0684094 9.47125 -0.0777189 9.76983 0.209376C10.0684 0.496471 10.0777 0.971254 9.79063 1.26983L5.54063 5.76983C5.39922 5.91689 5.20401 6 5 6C4.79599 6 4.60078 5.91689 4.45938 5.76983L0.209376 1.26983C-0.0777189 0.971254 -0.0684095 0.496471 0.230169 0.209376Z"
            fill="#101010"
          />
        </svg>
      )}
    </button>
  );
};
