import { FirstStepCard } from "./FirstStepCard";
import { SecondStepCard } from "./SecondStepCard";
import { ThirdStepCard } from "./ThirdStepCard";

export const FormContainer = ({
  step,
  handleOnChange,
  personalInfo,
  errors,
}) => {
  return (
    <div>
      {step === 1 && (
        <FirstStepCard handleOnChange={handleOnChange} errors={errors} />
      )}

      {step === 2 && (
        <SecondStepCard handleOnChange={handleOnChange} errors={errors} />
      )}

      {step === 3 && <ThirdStepCard personalInfo={personalInfo} />}
    </div>
  );
};
