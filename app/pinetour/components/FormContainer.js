import { FirstStepCard } from "./FirstStepCard";
import { SecondStepCard } from "./SecondStepCard";
import { ThirdStepCard } from "./ThirdStepCard";

export const FormContainer = ({ step, handleOnChange, personalInfo }) => {
  return (
    <div>
      {step === 1 && <SecondStepCard handleOnChange={handleOnChange} />}

      {step === 2 && <FirstStepCard handleOnChange={handleOnChange} />}

      {step === 3 && <ThirdStepCard personalInfo={personalInfo} />}
    </div>
  );
};
