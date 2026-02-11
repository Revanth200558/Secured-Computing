import { useState, ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface InteractiveCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  icon?: ReactNode;
  badge?: string;
  badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline';
  className?: string;
  expandable?: boolean;
  defaultExpanded?: boolean;
  onExpand?: (expanded: boolean) => void;
  style?: React.CSSProperties;
}

export const InteractiveCard = ({
  title,
  description,
  children,
  icon,
  badge,
  badgeVariant = 'default',
  className = '',
  expandable = false,
  defaultExpanded = false,
  onExpand,
  style,
}: InteractiveCardProps) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [isHovered, setIsHovered] = useState(false);

  const handleToggle = () => {
    const newExpanded = !isExpanded;
    setIsExpanded(newExpanded);
    onExpand?.(newExpanded);
  };

  return (
    <Card
      className={`
        transition-all duration-500 cursor-pointer transform
        ${isHovered ? 'scale-105 shadow-primary rotate-1' : 'scale-100 shadow-card'}
        ${isExpanded ? 'ring-2 ring-primary/50' : ''}
        hover:shadow-glow animate-zoom-in
        ${className}
      `}
      style={style}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={expandable ? handleToggle : undefined}
    >
      <CardHeader className="relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {icon && (
              <div className={`
                p-2 rounded-lg transition-all duration-300
                ${isHovered ? 'animate-bounce-gentle' : ''}
                bg-primary/10 text-primary
              `}>
                {icon}
              </div>
            )}
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                {title}
                {badge && (
                  <Badge variant={badgeVariant} className="animate-pulse">
                    {badge}
                  </Badge>
                )}
              </CardTitle>
              {description && (
                <CardDescription className="mt-1">{description}</CardDescription>
              )}
            </div>
          </div>
          {expandable && (
            <Button variant="ghost" size="icon" className="hover:animate-flip">
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </Button>
          )}
        </div>
        
        {/* Animated background gradient */}
        <div className={`
          absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5
          transition-all duration-500 opacity-0
          ${isHovered ? 'opacity-100' : ''}
        `} />
      </CardHeader>

      {(!expandable || isExpanded) && (
        <CardContent className={`
          transition-all duration-500
          ${expandable ? 'animate-slide-up' : ''}
        `}>
          {children}
        </CardContent>
      )}
    </Card>
  );
};