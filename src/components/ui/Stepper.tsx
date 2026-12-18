import { Check } from 'lucide-react';
import { cn } from '../../lib/cn';

export interface StepItem {
  id: string;
  number: number;
  label: string;
}

interface StepperProps {
  steps: StepItem[];
  activeStep: number;
  completedSteps?: number[];
  onStepClick?: (stepNumber: number) => void;
}

export function Stepper({
  steps,
  activeStep,
  completedSteps = [],
  onStepClick,
}: StepperProps) {
  const progressPercent =
    steps.length > 1 ? ((activeStep - 1) / (steps.length - 1)) * 100 : 100;

  return (
    <div className="space-y-3" aria-label="Calculator steps">
      <div className="flex flex-wrap items-center gap-2.5">
        {steps.map((step) => {
          const isActive = step.number === activeStep;
          const isCompleted = completedSteps.includes(step.number) && !isActive;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onStepClick?.(step.number)}
              aria-current={isActive ? 'step' : undefined}
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-4 py-2 min-h-[40px] text-sm font-medium border transition-all duration-200',
                isActive
                  ? 'bg-btn-primary border-transparent text-white shadow-purpleGlow'
                  : isCompleted
                    ? 'bg-[#141040] border-[#7C3AED] text-white hover:border-[#FF941F]'
                    : 'bg-[#0E1030] border-[#3A2E8A] text-[#B4BBD0] hover:border-[#FF941F] hover:text-white'
              )}
            >
              {isCompleted ? (
                <Check className="w-3.5 h-3.5 text-[#FF941F]" aria-hidden="true" />
              ) : null}
              <span>
                {step.number} · {step.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div
        className="h-1.5 w-full max-w-md rounded-full bg-[#141040] overflow-hidden border border-[#3A2E8A]/40"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={steps.length}
        aria-valuenow={activeStep}
        aria-label={`Step ${activeStep} of ${steps.length}`}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] via-[#DB2777] to-[#FF941F] transition-all duration-300"
          style={{ width: `${Math.max(15, progressPercent)}%` }}
        />
      </div>
    </div>
  );
}
