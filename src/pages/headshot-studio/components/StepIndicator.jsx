import React from 'react';

const StepIndicator = ({ currentStep, totalSteps }) => {
  const steps = [
    { id: 1, label: 'Upload Selfie' },
    { id: 2, label: 'Select Gender' },
    { id: 3, label: 'Choose Outfit' },
    { id: 4, label: 'Pick Background' },
    { id: 5, label: 'Generate' }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="flex items-center justify-between">
        {steps?.map((step, index) => (
          <div key={step?.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                  step?.id <= currentStep
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {step?.id}
              </div>
              <span className={`mt-2 text-xs font-medium hidden sm:block ${
                step?.id <= currentStep ? 'text-text-primary' : 'text-text-secondary'
              }`}>
                {step?.label}
              </span>
            </div>
            {index < steps?.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 sm:mx-4 transition-all duration-300 ${
                  step?.id < currentStep ? 'bg-accent' : 'bg-border'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepIndicator;