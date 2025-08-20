import styles from "./SelectedPost.module.scss";

export const SelectedPostModal = () => {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}></div>
    </div>
  );
};
