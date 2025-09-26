import { useState } from "react";

import { ProfileOptions } from "./options/ProfileOptions";
import { Avatar } from "../../../../../../shared/ui/avatar/Avatar";
import { LocalStorageService } from "../../../../../../shared/services/LocalStorageService";
import { DropdownButton } from "../../../../../../shared/ui/buttons/icons/dropdown/DropdownButton";

import styles from "./ProfileInfo.module.scss";

export const ProfileInfo = () => {
  const [isShowOptions, setIsShowOptions] = useState(false);
  const user = LocalStorageService.getUser();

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
