import type { ComponentProps, FC } from "react";

import { HidePasswordIcon } from "../../../../assets/icons/HidePasswordIcon";
import { ShowPasswordIcon } from "../../../../assets/icons/ShowPasswordIcon";

import commonStyles from "../IconButton.module.scss";
import btnStyles from "./ShowPasswordButton.module.scss";

export interface ShowPasswordButtonProps extends ComponentProps<"button"> {
  showPassword: boolean;
  isError: boolean;
}

export const ShowPasswordButton: FC<ShowPasswordButtonProps> = ({
  showPassword,
  isError,
  onClick,
}) => {
  const getClassName = () => {
    let className = `${commonStyles.icon__btn} ${btnStyles.icon__btn}`;
    if (isError) {
      className = `${className} ${commonStyles.incorrect}`;
    }
    return className;
  };

  return (
    <button type="button" className={getClassName()} onClick={onClick}>
      {showPassword ? <HidePasswordIcon /> : <ShowPasswordIcon />}
    </button>
  );
};
