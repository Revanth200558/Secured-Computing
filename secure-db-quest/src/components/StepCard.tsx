import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, Lock, Key, Shield, Database } from 'lucide-react';
import AnimatedTerminal from './AnimatedTerminal';

interface StepCardProps {
  stepNumber: number;
  title: string;
  description: string;
  code: string;
  result?: string;
  concept: string;
  icon?: 'lock' | 'key' | 'shield' | 'database';
  completed?: boolean;
  onComplete?: () => void;
}

const StepCard = ({ 
  stepNumber, 
  title, 
  description, 
  code, 
  result, 
  concept, 
  icon = 'shield',
  completed = false,
  onComplete 
}: StepCardProps) => {
  // Safe icon rendering with fallback
  const getIconComponent = () => {
    switch (icon) {
      case 'lock': return Lock;
      case 'key': return Key;
      case 'shield': return Shield;
      case 'database': return Database;
      default: return Shield;
    }
  };

  const IconComponent = getIconComponent();

  return (
    <Card className={`mb-6 transition-all duration-500 hover:shadow-lg ${
      completed ? 'border-success bg-success/5' : 'border-border hover:border-primary/50'
    } animate-fade-in`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-3 rounded-full ${
              completed 
                ? 'bg-success text-success-foreground' 
                : 'bg-gradient-to-r from-primary to-accent text-white'
            } animate-float`}>
              {completed ? (
                <CheckCircle className="h-6 w-6" />
              ) : (
                <IconComponent className="h-6 w-6" />
              )}
            </div>
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span>Step {stepNumber}: {title}</span>
              </CardTitle>
              <CardDescription className="mt-1">{description}</CardDescription>
            </div>
          </div>
          <Badge variant={completed ? "default" : "secondary"} className="bg-gradient-to-r from-primary to-accent">
            {concept}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="prose prose-sm max-w-none">
          <h4 className="text-lg font-semibold text-foreground mb-2">What's happening:</h4>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>

        <AnimatedTerminal
          title={`Step ${stepNumber} - ${title}`}
          code={code}
          result={result}
          onComplete={onComplete}
        />

        <div className="flex justify-between items-center pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            {completed && (
              <div className="flex items-center space-x-1 text-success">
                <CheckCircle className="h-4 w-4" />
                <span className="text-sm font-medium">Completed</span>
              </div>
            )}
          </div>
          
          {!completed && (
            <Button
              onClick={onComplete}
              className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
            >
              Mark as Complete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default StepCard;