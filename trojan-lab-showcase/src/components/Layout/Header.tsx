import { Shield, Home, Book, FlaskConical, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Book, label: "Theory", path: "/theory" },
    { icon: FlaskConical, label: "Lab", path: "/lab" },
    { icon: Brain, label: "Quiz", path: "/quiz" },
  ];

  return (
    <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
            <Shield className="h-8 w-8 text-primary animate-glow" />
            <div>
              <h1 className="text-xl font-bold text-foreground">CyberSec Lab</h1>
              <p className="text-sm text-muted-foreground">Trojan Malware Experiment</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map(({ icon: Icon, label, path }) => (
              <Button
                key={path}
                variant={location.pathname === path ? "default" : "ghost"}
                size="sm"
                onClick={() => navigate(path)}
                className="gap-2 transition-all duration-300 hover:scale-105"
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;