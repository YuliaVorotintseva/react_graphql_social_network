import { useTheme } from "../../../../../../../../../shared/libs/ThemeContext/useTheme";

import styles from "./ToggleSwitch.module.scss";

export const ToggleSwitch = () => {
  const { switchTheme } = useTheme();

  return (
    <label className={styles.toggle}>
      <input type="checkbox" onChange={switchTheme} />
      <span className={styles.slider}></span>
    </label>
  );
};
