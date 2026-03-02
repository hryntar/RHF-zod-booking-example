import { cn } from '@/lib/utils';
import { STEP_LABELS } from '@/lib/constants';
import { CheckIcon } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  completedSteps: number[];
}

export function StepIndicator({
  currentStep,
  completedSteps,
}: StepIndicatorProps) {
  return (
    <nav
      aria-label="Booking steps"
      className="flex items-center justify-between gap-2"
    >
      {STEP_LABELS.map((label, index) => {
        const stepNum = index + 1;
        const isCompleted = completedSteps.includes(index);
        const isCurrent = currentStep === index;

        return (
          <div
            key={label}
            className="flex flex-1 flex-col items-center gap-1.5"
          >
            {/* Step circle */}
            <div className="flex w-full items-center">
              {index > 0 && (
                <div
                  className={cn(
                    'h-0.5 flex-1 transition-colors',
                    isCompleted || isCurrent ? 'bg-primary' : 'bg-border',
                  )}
                />
              )}

              <div
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-all',
                  isCompleted
                    ? 'bg-primary text-primary-foreground'
                    : isCurrent
                      ? 'border-2 border-primary bg-background text-primary'
                      : 'border-2 border-border bg-background text-muted-foreground',
                )}
              >
                {isCompleted ? <CheckIcon className="size-4" /> : stepNum}
              </div>

              {index < STEP_LABELS.length - 1 && (
                <div
                  className={cn(
                    'h-0.5 flex-1 transition-colors',
                    isCompleted ? 'bg-primary' : 'bg-border',
                  )}
                />
              )}
            </div>

            {/* Step label */}
            <span
              className={cn(
                'text-xs font-medium transition-colors',
                isCurrent
                  ? 'text-primary'
                  : isCompleted
                    ? 'text-foreground'
                    : 'text-muted-foreground',
              )}
            >
              {label}
            </span>
          </div>
        );
      })}
    </nav>
  );
}
