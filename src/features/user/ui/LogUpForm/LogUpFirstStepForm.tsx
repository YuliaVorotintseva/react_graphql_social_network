import type { FC } from "react";
import { useForm } from "react-hook-form";

import type { RegistrationFirstStepData } from "../../../../shared/types/types";
import { Button } from "../../../../shared/ui/buttons/primary/Button";
import { EmailController } from "../../../../shared/components/controllers/EmailController/EmailController";
import { PasswordController } from "../../../../shared/components/controllers/PasswordController/PasswordController";

import styles from "../styles/AuthForm.module.scss";

export type LogupFirstStepFormData = {
  email: string;
  password: string;
  passwordConfirm: string;
};

export type LogUpFirstStepFormProps = {
  onContinue: (data: RegistrationFirstStepData) => void;
};

export const LogUpFirstStepForm: FC<LogUpFirstStepFormProps> = ({
  onContinue,
}) => {
  const { control, handleSubmit } = useForm<LogupFirstStepFormData>({
    defaultValues: {
      email: "",
      password: "",
      passwordConfirm: "",
    },
    mode: "onChange",
  });

  const onSubmit = (data: RegistrationFirstStepData) => {
    onContinue(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.form__wrap}>
        <p className={styles.info}>
          Чтобы создать аккаунт введите Ваш Email и придумайте пароль.
        </p>
        <EmailController
          name="email"
          control={control}
          placeholder="Write your email here"
        />
        <PasswordController
          name="password"
          control={control}
          placeholder="Write your password here"
        />
        <PasswordController
          name="passwordConfirm"
          control={control}
          description="Введите пароль еще раз"
          placeholder="Write your password again"
        />
      </div>
      <Button content="Далее" classBtnWidth="large" />
    </form>
  );
};
