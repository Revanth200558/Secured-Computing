import { CheckCircle, Circle, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Step {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  isActive: boolean;
  isAccessible: boolean;
}

interface ProgressTrackerProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

export const ProgressTracker = ({ steps, currentStep, className = '' }: ProgressTrackerProps) => {
  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Learning Progress</h3>
        <Badge variant="secondary" className="animate-pulse">
          {steps.filter(s => s.isCompleted).length}/{steps.length} Complete
        </Badge>
      </div>

      <div className="relative">
        {/* Progress Line */}
        <div className="absolute left-6 top-8 bottom-0 w-0.5 bg-muted" />
        <div 
          className="absolute left-6 top-8 w-0.5 bg-gradient-primary transition-all duration-1000 ease-out"
          style={{ 
            height: `${(steps.filter(s => s.isCompleted).length / steps.length) * 100}%` 
          }}
        />

        {/* Steps */}
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`
                relative flex items-start gap-4 p-4 rounded-lg transition-all duration-300
                ${step.isActive ? 'bg-primary/5 animate-glow-pulse' : ''}
                ${step.isCompleted ? 'bg-secondary/5' : ''}
                ${!step.isAccessible ? 'opacity-50' : 'hover:bg-muted/30'}
              `}
            >
              {/* Step Icon */}
              <div className={`
                relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300
                ${step.isCompleted 
                  ? 'bg-secondary border-secondary text-secondary-foreground animate-bounce-gentle' 
                  : step.isActive 
                    ? 'bg-primary border-primary text-primary-foreground animate-pulse-glow'
                    : !step.isAccessible
                      ? 'bg-muted border-muted'
                      : 'bg-background border-muted-foreground'
                }
              `}>
                {step.isCompleted ? (
                  <CheckCircle className="w-6 h-6" />
                ) : !step.isAccessible ? (
                  <Lock className="w-5 h-5" />
                ) : (
                  <Circle className="w-5 h-5" />
                )}
              </div>

              {/* Step Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className={`
                    font-medium transition-colors duration-300
                    ${step.isActive ? 'text-primary' : step.isCompleted ? 'text-secondary' : ''}
                  `}>
                    {step.title}
                  </h4>
                  {step.isActive && (
                    <Badge variant="default" className="text-xs animate-pulse">
                      Current
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>

              {/* Completion Animation */}
              {step.isCompleted && (
                <div className="absolute inset-0 bg-secondary/10 rounded-lg opacity-0 animate-fade-in" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};