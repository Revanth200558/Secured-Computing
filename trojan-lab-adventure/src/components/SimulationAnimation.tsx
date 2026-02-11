import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  Monitor, 
  Play, 
  Pause, 
  RotateCcw, 
  Calculator, 
  FileText, 
  Palette, 
  Info,
  FolderOpen,
  AlertTriangle
} from "lucide-react";

interface AppWindow {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  x: number;
  y: number;
  isOpen: boolean;
}

export const SimulationAnimation = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState("");
  const [apps, setApps] = useState<AppWindow[]>([
    { id: "calc", name: "Calculator", icon: Calculator, x: 10, y: 10, isOpen: false },
    { id: "notepad", name: "Notepad", icon: FileText, x: 200, y: 50, isOpen: false },
    { id: "paint", name: "Paint", icon: Palette, x: 400, y: 20, isOpen: false },
    { id: "sysinfo", name: "System Info", icon: Info, x: 100, y: 150, isOpen: false },
    { id: "explorer", name: "Explorer", icon: FolderOpen, x: 300, y: 120, isOpen: false },
  ]);

  const steps = [
    "Initializing Trojan simulation...",
    "Opening Calculator application...",
    "Starting Notepad editor...",
    "Launching Paint program...",
    "Accessing System Information...",
    "Opening File Explorer...",
    "Gathering system data...",
    "Simulation complete!"
  ];

  const runSimulation = async () => {
    setIsRunning(true);
    setProgress(0);
    
    // Reset apps
    setApps(prev => prev.map(app => ({ ...app, isOpen: false })));
    
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(steps[i]);
      setProgress((i + 1) / steps.length * 100);
      
      // Open corresponding app
      if (i > 0 && i < 6) {
        const appIndex = i - 1;
        setApps(prev => {
          const newApps = [...prev];
          newApps[appIndex].isOpen = true;
          return newApps;
        });
      }
      
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
    
    setIsRunning(false);
  };

  const resetSimulation = () => {
    setIsRunning(false);
    setProgress(0);
    setCurrentStep("");
    setApps(prev => prev.map(app => ({ ...app, isOpen: false })));
  };

  return (
    <div className="space-y-6">
      <Card className="gradient-card border-cyber-blue/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Monitor className="h-6 w-6 text-cyber-blue" />
              <CardTitle className="text-cyber-blue">Trojan Execution Simulation</CardTitle>
            </div>
            <div className="flex gap-2">
              <Button 
                variant={isRunning ? "danger" : "cyber"} 
                onClick={isRunning ? () => setIsRunning(false) : runSimulation}
                disabled={isRunning}
              >
                {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {isRunning ? "Running..." : "Start Simulation"}
              </Button>
              <Button variant="outline" onClick={resetSimulation}>
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Progress Section */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="text-cyber-green">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
              {currentStep && (
                <p className="text-sm text-cyber-green animate-pulse">
                  {currentStep}
                </p>
              )}
            </div>

            {/* Virtual Desktop Simulation */}
            <div className="relative bg-muted/20 rounded-lg border-2 border-dashed border-border h-80 overflow-hidden">
              <div className="absolute inset-0 p-4">
                <div className="flex items-center justify-between mb-4 bg-muted/50 p-2 rounded">
                  <span className="text-sm font-mono text-cyber-green">Virtual Machine Desktop</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-destructive"></div>
                    <div className="w-3 h-3 rounded-full bg-warning"></div>
                    <div className="w-3 h-3 rounded-full bg-cyber-green"></div>
                  </div>
                </div>
                
                {/* Application Windows */}
                {apps.map((app) => {
                  const Icon = app.icon;
                  return (
                    <div
                      key={app.id}
                      className={`absolute bg-card border rounded-lg p-3 transition-all duration-500 ${
                        app.isOpen 
                          ? 'opacity-100 scale-100 animate-float' 
                          : 'opacity-0 scale-0'
                      }`}
                      style={{ 
                        left: `${app.x}px`, 
                        top: `${app.y + 40}px`,
                        width: '120px',
                        height: '80px'
                      }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="h-4 w-4 text-cyber-blue" />
                        <span className="text-xs font-medium truncate">{app.name}</span>
                      </div>
                      <div className="bg-muted/50 h-8 rounded animate-pulse"></div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Warning Notice */}
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                <div>
                  <h4 className="font-semibold text-warning mb-1">Simulation Notice</h4>
                  <p className="text-sm text-muted-foreground">
                    This is a safe simulation that demonstrates how a Trojan might behave. 
                    In reality, malware would perform malicious actions instead of just opening applications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};