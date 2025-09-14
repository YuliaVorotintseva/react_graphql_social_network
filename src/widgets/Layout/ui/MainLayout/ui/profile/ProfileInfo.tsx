import { useState } from "react";

import { ProfileOptions } from "./options/ProfileOptions";
import { Avatar } from "../../../../../../shared/ui/avatar/Avatar";
import { useAuth } from "../../../../../../app/contexts/AuthContext/useAuth";
import { DropdownButton } from "../../../../../../shared/ui/buttons/icons/dropdown/DropdownButton";

import styles from "./ProfileInfo.module.scss";

export const ProfileInfo = () => {
  const [isShowOptions, setIsShowOptions] = useState(false);
  const { user } = useAuth();

  return (
    <div className={styles.wrap__profile}>
      <div className={styles.profile__info}>
        <Avatar avatarUrl={user?.avatarUrl} format="header" />
        <span>{`${user?.firstName || "unknown"} ${user?.lastName || "unknown"}`}</span>
        <DropdownButton
          onSwitchProps={() => setIsShowOptions(!isShowOptions)}
        />
      </div>
      {isShowOptions && <ProfileOptions />}
    </div>
  );
};
