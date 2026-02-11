import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useTheme } from "@/components/theme-provider";
import { 
  Menu, 
  Moon, 
  Sun, 
  Home, 
  Shield, 
  Lock, 
  Key, 
  FileText, 
  Brain,
  CheckCircle,
  Circle
} from "lucide-react";

interface NavbarProps {
  currentStep: number;
  completedSteps: Set<number>;
  quizScore: number;
}

const navItems = [
  { name: "Home", path: "/", icon: Home, step: -1 },
  { name: "Introduction", path: "/introduction", icon: Shield, step: 0 },
  { name: "Threats", path: "/threats", icon: Lock, step: 1 },
  { name: "Access Control", path: "/access-control", icon: Key, step: 2 },
  { name: "Authentication", path: "/authentication", icon: Lock, step: 3 },
  { name: "Audit Logging", path: "/audit-logging", icon: FileText, step: 4 },
  { name: "Quiz", path: "/quiz", icon: Brain, step: 5 },
  { name: "Summary", path: "/summary", icon: CheckCircle, step: 6 },
];

export function Navbar({ currentStep, completedSteps, quizScore }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const location = useLocation();

  const isStepAccessible = (step: number) => {
    if (step === -1) return true; // Home is always accessible
    return step <= currentStep || completedSteps.has(step);
  };

  const getStepIcon = (step: number) => {
    if (completedSteps.has(step)) {
      return <CheckCircle className="w-4 h-4 text-secondary" />;
    }
    return <Circle className="w-4 h-4 text-muted-foreground" />;
  };

  const NavLink = ({ item }: { item: typeof navItems[0] }) => {
    const isActive = location.pathname === item.path;
    const isAccessible = isStepAccessible(item.step);
    const Icon = item.icon;

    return (
      <Link
        to={item.path}
        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
          isActive
            ? "bg-primary text-primary-foreground shadow-primary"
            : isAccessible
            ? "hover:bg-muted text-foreground"
            : "text-muted-foreground cursor-not-allowed opacity-50"
        }`}
        onClick={(e) => {
          if (!isAccessible) {
            e.preventDefault();
          } else {
            setIsOpen(false);
          }
        }}
      >
        <Icon className="w-4 h-4" />
        <span className="font-medium">{item.name}</span>
        {item.step >= 0 && (
          <div className="ml-auto">
            {getStepIcon(item.step)}
          </div>
        )}
      </Link>
    );
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary animate-pulse-glow" />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              DB Security Lab
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.slice(0, 4).map((item) => (
              <NavLink key={item.path} item={item} />
            ))}
          </div>

          {/* Progress Indicator */}
          <div className="hidden md:flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Progress:</span>
            <div className="flex gap-1">
              {Array.from({ length: 7 }, (_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    completedSteps.has(i) ? "bg-secondary" : "bg-muted"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{completedSteps.size}/7</span>
          </div>

          {/* Theme Toggle & Mobile Menu */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="mt-6 space-y-4">
                  <div className="text-lg font-semibold">Navigation</div>
                  <div className="space-y-2">
                    {navItems.map((item) => (
                      <NavLink key={item.path} item={item} />
                    ))}
                  </div>
                  
                  {/* Mobile Progress */}
                  <div className="pt-4 border-t">
                    <div className="text-sm font-medium mb-2">Learning Progress</div>
                    <div className="flex gap-1 mb-2">
                      {Array.from({ length: 7 }, (_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full ${
                            completedSteps.has(i) ? "bg-secondary" : "bg-muted"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {completedSteps.size} of 7 steps completed
                    </div>
                    {quizScore > 0 && (
                      <div className="text-sm text-primary font-medium">
                        Quiz Score: {quizScore}%
                      </div>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}