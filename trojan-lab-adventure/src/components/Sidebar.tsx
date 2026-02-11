import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Shield, 
  Target, 
  BookOpen, 
  PlayCircle, 
  Code, 
  Eye, 
  HelpCircle, 
  ExternalLink,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const sections = [
  { id: "introduction", label: "Introduction", icon: Shield },
  { id: "objective", label: "Objective", icon: Target },
  { id: "theory", label: "Theory", icon: BookOpen },
  { id: "procedure", label: "Procedure", icon: PlayCircle },
  { id: "code", label: "Code", icon: Code },
  { id: "output", label: "Output", icon: Eye },
  { id: "quiz", label: "Quiz", icon: HelpCircle },
  { id: "references", label: "References", icon: ExternalLink },
];

export const Sidebar = ({ activeSection, onSectionChange }: SidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const SidebarContent = () => (
    <div className="gradient-card border-r border-border h-full">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <Shield className="h-8 w-8 text-cyber-green animate-pulse-glow" />
          <div>
            <h2 className="text-xl font-bold gradient-cyber bg-clip-text text-transparent">
              Trojan Lab
            </h2>
            <p className="text-sm text-muted-foreground">Virtual Security Lab</p>
          </div>
        </div>
      </div>
      
      <ScrollArea className="flex-1 px-4 py-6">
        <nav className="space-y-2">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            
            return (
              <Button
                key={section.id}
                variant={isActive ? "cyber" : "ghost"}
                className={cn(
                  "w-full justify-start text-left",
                  isActive && "border-cyber-blue shadow-lg"
                )}
                onClick={() => {
                  onSectionChange(section.id);
                  setIsOpen(false);
                }}
              >
                <Icon className="h-4 w-4" />
                {section.label}
              </Button>
            );
          })}
        </nav>
      </ScrollArea>
      
      <div className="p-4 border-t border-border">
        <div className="text-xs text-muted-foreground text-center">
          Educational Purpose Only
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <Button
        variant="outline"
        size="icon"
        onClick={toggleSidebar}
        className="md:hidden fixed top-4 left-4 z-50 cyber-glow"
      >
        {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </Button>

      {/* Desktop Sidebar */}
      <div className="hidden md:block w-80 h-full">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-40">
          <div 
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-80">
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  );
};