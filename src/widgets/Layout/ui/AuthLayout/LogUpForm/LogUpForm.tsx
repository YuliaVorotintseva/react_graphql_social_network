import { useState } from "react";

import { useAuth } from "../../../../../app/contexts/AuthContext/useAuth";
import { LogUpFirstStepForm } from "./LogUpFirstStepForm";
import { LogUpSecondStepForm } from "./LogUpSecondStepForm";
import type {
  RegistrationData,
  RegistrationFirstStepData,
  RegistrationSecondStepFormData,
} from "../../../../../shared/types/types";

import styles from "../AuthForm.module.scss";

export const LogUpForm = () => {
  const [firstStepData, setFirstStepData] =
    useState<RegistrationFirstStepData | null>(null);
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);
  const { logup } = useAuth();

  const onContinue = (data: RegistrationFirstStepData) => {
    setFirstStepData(data);
    setCurrentStep(2);
  };

  const onSubmit = async (secondStepData: RegistrationSecondStepFormData) => {
    if (!firstStepData) {
      return;
    }

    try {
      const userData: RegistrationData = {
        password: firstStepData.password,
        email: firstStepData.email,
        passwordConfirm: firstStepData.passwordConfirm,
        firstName: secondStepData.firstName,
        lastName: secondStepData.lastName,
        middleName: secondStepData.middleName,
      };
      await logup(userData);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={styles.logup}>
      <p className={styles.logup__info}>Шаг {currentStep} из 2</p>
      {currentStep === 1 ? (
        <LogUpFirstStepForm onContinue={onContinue} />
      ) : (
        <LogUpSecondStepForm onSubmit={onSubmit} />
      )}
    </div>
  );
};
