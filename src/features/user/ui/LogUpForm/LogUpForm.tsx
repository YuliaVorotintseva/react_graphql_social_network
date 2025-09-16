import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { LogUpFirstStepForm } from "./LogUpFirstStepForm";
import { LogUpSecondStepForm } from "./LogUpSecondStepForm";
import type {
  RegistrationData,
  RegistrationFirstStepData,
  RegistrationSecondStepFormData,
} from "../../../../shared/types/types";
import { useLogup } from "../../modal/useLogup";
import { ROUTES } from "../../../../shared/config/routes";

import styles from "../styles/AuthForm.module.scss";

export const LogUpForm = () => {
  const navigate = useNavigate();
  const [isLoggedUp, setIsLoggedUp] = useState(false);
  const [logupError, setLogupError] = useState<string | null>(null);
  const [firstStepData, setFirstStepData] =
    useState<RegistrationFirstStepData | null>(null);
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);
  const { logup, loading } = useLogup();

  useEffect(() => {
    if (isLoggedUp) {
      navigate(ROUTES.PROFILE, { replace: true });
    }
  }, [isLoggedUp, navigate]);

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
      setLogupError(null);
      await logup(userData);
      setIsLoggedUp(true);
    } catch (error: unknown) {
      console.log(error);
      setLogupError("Не удалось произвести регистрацию");
      setIsLoggedUp(false);
    }
  };

  return (
    <div className={styles.logup}>
      <p className={styles.logup__info}>Шаг {currentStep} из 2</p>
      {currentStep === 1 ? (
        <LogUpFirstStepForm onContinue={onContinue} />
      ) : (
        <LogUpSecondStepForm onSubmit={onSubmit} isLoading={loading} />
      )}
      {logupError && <span className="error">{logupError}</span>}
    </div>
  );
};
