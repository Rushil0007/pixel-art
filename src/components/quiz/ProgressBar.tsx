interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const ProgressBar = ({ currentStep, totalSteps }: ProgressBarProps) => {
  return (
    <div 
      className="flex gap-3 w-full max-w-xl mx-auto"
      role="progressbar"
      aria-valuenow={currentStep}
      aria-valuemin={1}
      aria-valuemax={totalSteps}
      aria-label={`Question ${currentStep} of ${totalSteps}`}
    >
      {Array.from({ length: totalSteps }, (_, index) => (
        <div
          key={index}
          className={`quiz-progress-segment flex-1 ${
            index < currentStep ? "active" : ""
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
};

export default ProgressBar;
