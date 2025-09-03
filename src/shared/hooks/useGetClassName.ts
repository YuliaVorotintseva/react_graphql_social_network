import { useTheme } from "../../app/contexts/ThemeContext/useTheme";

export const useGetClassName = (styles: CSSModuleClasses) => {
  const { theme } = useTheme();

  return (baseClassName: string) =>
    theme === "light"
      ? `${styles[baseClassName]} ${styles.light__mode}`
      : `${styles[baseClassName]} ${styles.dark__mode}`;
};
