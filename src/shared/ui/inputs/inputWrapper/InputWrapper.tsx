import { type FC, useEffect, useRef } from "react";

import type { InputProps } from "../InputProps";
import { Input } from "../default/Input/Input";

import styles from "./InputWrapper.module.scss";

export const InputWrapper: FC<InputProps> = (props) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleFocus = () => {
      inputRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    };

    const handleResize = () => {
      if (document.activeElement === inputRef.current) {
        inputRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
    };

    const input = inputRef.current;
    input?.addEventListener("focus", handleFocus);
    window.addEventListener("resize", handleResize);

    return () => {
      input?.removeEventListener("focus", handleFocus);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className={styles.wrapper}>
      <Input {...props} ref={inputRef} />
    </div>
  );
};
