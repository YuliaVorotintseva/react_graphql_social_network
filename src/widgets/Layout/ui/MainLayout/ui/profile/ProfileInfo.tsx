import { useState } from "react";

import { ProfileOptions } from "./options/ProfileOptions";
import { useAuth } from "../../../../../../app/contexts/AuthContext/useAuth";
import { DropdownButton } from "../../../../../../shared/ui/buttons/icons/dropdown/DropdownButton";

import styles from "./ProfileInfo.module.scss";

export const ProfileInfo = () => {
  const [isShowOptions, setIsShowOptions] = useState(false);
  const { user } = useAuth();

  return (
    <div className={styles.wrap__profile}>
      <div className={styles.profile__info}>
        <img
          src={user?.avatarUrl || "src/shared/icons/person.svg"}
          alt="avatar"
          className={styles.profile__avatar}
        />
        <span>{`${user?.firstName || "unknown"} ${user?.lastName || "unknown"}`}</span>
        <DropdownButton
          onSwitchProps={() => setIsShowOptions(!isShowOptions)}
        />
      </div>
      {isShowOptions && <ProfileOptions />}
    </div>
  );
};
