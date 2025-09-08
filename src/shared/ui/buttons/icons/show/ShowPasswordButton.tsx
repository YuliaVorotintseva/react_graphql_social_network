import type { ComponentProps, FC } from "react";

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
      {showPassword ? (
        <svg
          width="22"
          height="20"
          viewBox="0 0 22 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3.04557 6.22257C2.12247 7.31382 1.41806 8.59601 1 10.0015C2.2913 14.338 6.30875 17.5 11.0647 17.5C12.0573 17.5 13.0177 17.3623 13.9279 17.1049M5.29327 4.22763C6.94953 3.13558 8.93335 2.5 11.0656 2.5C15.8216 2.5 19.8391 5.66205 21.1304 9.99852C20.4185 12.3919 18.8762 14.4277 16.8376 15.772M5.29327 4.22763L2.06564 1M5.29327 4.22763L8.94432 7.87868M16.8376 15.772L20.0656 19M16.8376 15.772L13.187 12.1213M13.187 12.1213C13.7299 11.5784 14.0656 10.8284 14.0656 10C14.0656 8.34315 12.7225 7 11.0656 7C10.2372 7 9.48722 7.33579 8.94432 7.87868M13.187 12.1213L8.94432 7.87868"
            fill="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg
          width="22"
          height="17"
          viewBox="0 0 22 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.05186 8.8224C0.982778 8.61513 0.982712 8.39073 1.05167 8.18343C2.44004 4.00972 6.3771 1 11.0171 1C15.655 1 19.5905 4.00692 20.9806 8.1776C21.0497 8.38487 21.0498 8.60927 20.9808 8.81658C19.5925 12.9903 15.6554 16 11.0154 16C6.37751 16 2.44195 12.9931 1.05186 8.8224Z"
            fill="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.0163 8.5C14.0163 10.1569 12.6732 11.5 11.0163 11.5C9.35945 11.5 8.01631 10.1569 8.01631 8.5C8.01631 6.84315 9.35945 5.5 11.0163 5.5C12.6732 5.5 14.0163 6.84315 14.0163 8.5Z"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
};
