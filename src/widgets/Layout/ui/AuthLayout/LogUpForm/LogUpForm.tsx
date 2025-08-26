import { useState } from "react";

import { useAuth } from "../../../../../app/contexts/AuthContext/useAuth";
import { LogUpFirstStepForm } from "./LogUpFirstStepForm";
import { LogUpSecondStepForm } from "./LogUpSecondStepForm";
import type {
  RegistrationData,
  RegistrationFirstStepData,
  RegistrationSecondStepFormData,
} from "../../../../../shared/types";

export const LogUpForm = () => {
  const [firstStepData, setFirstStepData] =
    useState<RegistrationFirstStepData | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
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
        firstName: secondStepData.firstName,
        lastName: secondStepData.lastName,
        patronymic: secondStepData.patronymic || "",
        password: firstStepData.password,
        email: firstStepData.email,
      };
      await logup({ ...userData });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      {currentStep === 1 ? (
        <LogUpFirstStepForm onContinue={onContinue} />
      ) : (
        <LogUpSecondStepForm onSubmit={onSubmit} />
      )}
    </div>
  );
};
