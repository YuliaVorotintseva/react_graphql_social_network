import { CorrectIcon } from "../../../assets/icons/CorrectIcon";
import { IncorrectIcon } from "../../../assets/icons/IncorrectIcon";

export const getIcon = (isError: boolean) => {
  if (isError) {
    return <IncorrectIcon />;
  }
  return <CorrectIcon />;
};
