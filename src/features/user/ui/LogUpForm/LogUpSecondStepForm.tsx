import type { FC } from "react";
import { useForm } from "react-hook-form";

import { TextController } from "../../../../shared/ui/inputs/default/TextController/TextController";
import type { RegistrationSecondStepFormData } from "../../../../shared/types/types";
import { Button } from "../../../../shared/ui/buttons/primary/Button";

import styles from "../styles/AuthForm.module.scss";

export type LogupSecondStepFormData = {
  firstName: string;
  middleName: string;
  lastName: string;
};

export type LogUpSecondStepFormProps = {
  onSubmit: (data: RegistrationSecondStepFormData) => void;
  isLoading: boolean;
};

export const LogUpSecondStepForm: FC<LogUpSecondStepFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const { control, handleSubmit } = useForm<LogupSecondStepFormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      middleName: "",
    },
    mode: "onChange",
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.form__wrap}>
        <p className={styles.info}>
          Дополните свой профиль личной информацией.
        </p>
        <TextController
          name="firstName"
          control={control}
          description="Имя"
          placeholder="Write your firstname here"
        />
        <TextController
          name="lastName"
          control={control}
          description="Фамилия"
          placeholder="Write your lastname here"
        />
        <TextController
          name="middleName"
          control={control}
          description="Отчество"
          placeholder="Write your middlename here"
        />
      </div>
      <Button
        content="Создать аккаунт"
        classBtnWidth="large"
        isLoading={isLoading}
      />
    </form>
  );
};
