import { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "primary" | "danger" | "success" | "warning";
  hover?: boolean;
  onClick?: () => void;
}

const GlowCard = ({ 
  children, 
  className, 
  glowColor = "primary", 
  hover = true,
  onClick 
}: GlowCardProps) => {
  const glowClasses = {
    primary: "border-primary/20 shadow-[0_0_20px_hsl(var(--primary)/0.2)]",
    danger: "border-destructive/20 shadow-[0_0_20px_hsl(var(--destructive)/0.2)]",
    success: "border-success/20 shadow-[0_0_20px_hsl(var(--success)/0.2)]",
    warning: "border-warning/20 shadow-[0_0_20px_hsl(var(--warning)/0.2)]",
  };

  const hoverClasses = {
    primary: "hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)]",
    danger: "hover:shadow-[0_0_30px_hsl(var(--destructive)/0.4)]",
    success: "hover:shadow-[0_0_30px_hsl(var(--success)/0.4)]",
    warning: "hover:shadow-[0_0_30px_hsl(var(--warning)/0.4)]",
  };

  return (
    <Card
      className={cn(
        "transition-all duration-300 border-2",
        glowClasses[glowColor],
        hover && hoverClasses[glowColor],
        hover && "hover:scale-[1.02]",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      {children}
    </Card>
  );
};

export default GlowCard;