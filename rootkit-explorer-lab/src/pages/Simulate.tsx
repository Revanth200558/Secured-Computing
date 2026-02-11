import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Play, Square, Terminal } from "lucide-react";
import TerminalSimulation from "@/components/TerminalSimulation";

const Simulate = () => {
  const navigate = useNavigate();
  const [isRunning, setIsRunning] = useState(false);
  const [currentSimulation, setCurrentSimulation] = useState<'rkhunter' | 'gmer' | null>(null);

  const simulations = [
    {
      id: 'rkhunter' as const,
      title: 'rkhunter Scan Simulation',
      description: 'Experience a realistic rkhunter scanning process',
      icon: Terminal,
    },
    {
      id: 'gmer' as const,
      title: 'GMER Scan Simulation',
      description: 'Simulate GMER rootkit detection on Windows',
      icon: Terminal,
    }
  ];

  const startSimulation = (type: 'rkhunter' | 'gmer') => {
    setCurrentSimulation(type);
    setIsRunning(true);
  };

  const stopSimulation = () => {
    setIsRunning(false);
    setCurrentSimulation(null);
  };

  return (
    <div className="min-h-screen bg-gradient-mesh relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-10 right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-10 w-60 h-60 bg-accent/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1.5s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="mb-8 animate-fade-in-up">
          <Button 
            variant="glass" 
            onClick={() => navigate("/learn")}
            className="mb-6 hover-lift"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Learn
          </Button>
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">Virtual Lab Simulation</h1>
            <div className="w-20 h-1 bg-gradient-primary mx-auto mb-4 rounded-full"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Practice rootkit detection in a safe, simulated environment</p>
          </div>
        </div>

        {!currentSimulation ? (
          <div className="grid md:grid-cols-2 gap-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            {simulations.map((sim, index) => (
              <Card key={sim.id} className={`group hover-lift glass border-0 animate-fade-in animate-stagger-${index + 1}`}>
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-6">
                    <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-primary shadow-glow group-hover:scale-110 transition-all duration-300">
                      <sim.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-xl text-card-foreground">{sim.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-muted-foreground mb-6 leading-relaxed">{sim.description}</p>
                  <Button 
                    onClick={() => startSimulation(sim.id)}
                    variant="premium"
                    className="w-full group-hover:scale-105 transition-transform"
                    size="lg"
                  >
                    <Play className="w-5 h-5 mr-3" />
                    Start Simulation
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-8 animate-scale-in">
            <Card className="glass border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <h2 className="text-2xl font-semibold text-card-foreground">
                      {currentSimulation === 'rkhunter' ? '🛡️ rkhunter' : '🔍 GMER'} Simulation Running
                    </h2>
                  </div>
                  <Button 
                    variant="destructive" 
                    onClick={stopSimulation}
                    className="hover-lift"
                  >
                    <Square className="w-4 h-4 mr-2" />
                    Stop Simulation
                  </Button>
                </div>
              </CardContent>
            </Card>

            <TerminalSimulation 
              type={currentSimulation} 
              isRunning={isRunning}
              onComplete={() => {
                setIsRunning(false);
                setTimeout(() => {
                  navigate("/quiz");
                }, 2000);
              }}
            />
          </div>
        )}

        {!currentSimulation && (
          <div className="mt-16 text-center animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <Card className="glass border-0 max-w-3xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-card-foreground">Learning Objectives</h3>
                <div className="grid md:grid-cols-2 gap-6 text-left">
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      Understand how rootkit scanners work
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      Experience the scanning process firsthand
                    </li>
                  </ul>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      Learn to interpret scan results
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      Practice threat identification and removal
                    </li>
                  </ul>
                </div>
                <div className="mt-8">
                  <Button variant="outline" onClick={() => navigate("/quiz")} className="hover-lift">
                    Skip to Quiz
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Simulate;