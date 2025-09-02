export type IconButtonType = {
  type?: "submit" | "reset" | "button" | undefined;
  disabled?: boolean;
  onClick?: () => void;
  onClickWithBoolValue?: (value: boolean) => void;
};
