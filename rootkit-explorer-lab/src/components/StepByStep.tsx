import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Step {
  title: string;
  icon: React.ComponentType<any>;
  content: string;
  details: string[];
}

interface StepByStepProps {
  step: Step;
  stepNumber: number;
}

const StepByStep = ({ step, stepNumber }: StepByStepProps) => {
  const IconComponent = step.icon;

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground">
            <IconComponent className="w-6 h-6" />
          </div>
          <div>
            <Badge variant="secondary" className="mb-2">
              Step {stepNumber}
            </Badge>
            <CardTitle className="text-2xl">{step.title}</CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-lg leading-relaxed">{step.content}</p>
        
        <div className="space-y-3">
          <h4 className="font-semibold text-lg">Key Points:</h4>
          <ul className="space-y-2">
            {step.details.map((detail, index) => (
              <li 
                key={index} 
                className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary/70 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visual Animation Area */}
        <div className="mt-8 p-6 bg-card border rounded-lg">
          <div className="flex items-center justify-center h-40">
            <div className="relative">
              <IconComponent className="w-20 h-20 text-primary animate-pulse" />
              <div className="absolute -inset-4 border-2 border-primary/30 rounded-full animate-ping" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StepByStep;