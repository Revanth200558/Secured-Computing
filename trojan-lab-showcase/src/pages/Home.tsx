import { useNavigate } from "react-router-dom";
import { Shield, Play, Brain, BookOpen, AlertTriangle, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import GlowCard from "@/components/UI/GlowCard";
import TypingText from "@/components/UI/TypingText";
import cyberHero from "@/assets/cyber-hero.jpg";
import trojanThreat from "@/assets/trojan-threat.jpg";

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: BookOpen,
      title: "Interactive Theory",
      description: "Learn about Trojan malware with animated explanations and real-world examples",
      action: () => navigate("/theory"),
      color: "primary" as const
    },
    {
      icon: Play,
      title: "Virtual Lab",
      description: "Step-by-step guided simulation in a safe virtual environment",
      action: () => navigate("/lab"),
      color: "success" as const
    },
    {
      icon: Brain,
      title: "Knowledge Quiz",
      description: "Test your understanding with interactive MCQs and instant feedback",
      action: () => navigate("/quiz"),
      color: "warning" as const
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${cyberHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Shield className="h-16 w-16 text-primary animate-glow" />
              <AlertTriangle className="h-12 w-12 text-destructive animate-pulse-danger" />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              <TypingText 
                text="🛡️ Cybersecurity Lab" 
                speed={100}
              />
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-foreground">
              Trojan Malware Experiment (EX.NO:11)
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Explore the world of cybersecurity through interactive simulations. Learn how Trojan malware works, 
              practice detection techniques, and understand defense mechanisms in a safe virtual environment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate("/lab")}
                className="bg-gradient-to-r from-primary to-accent hover:scale-105 transition-all duration-300 shadow-[0_0_20px_hsl(var(--primary)/0.3)]"
              >
                <Play className="mr-2 h-5 w-5" />
                Start Experiment
              </Button>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-primary/50 hover:bg-primary/10 hover:scale-105 transition-all duration-300"
                  >
                    <BookOpen className="mr-2 h-5 w-5" />
                    What is a Trojan?
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-6 w-6 text-destructive" />
                      Understanding Trojan Malware
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <img 
                      src={trojanThreat} 
                      alt="Trojan Malware Threat" 
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <p className="text-muted-foreground">
                      A Trojan horse is a type of malware that disguises itself as legitimate software 
                      to trick users into installing it. Unlike viruses, Trojans don't replicate themselves 
                      but instead rely on social engineering to spread.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                        <h4 className="font-semibold text-destructive mb-2">Dangerous Activities</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Data theft</li>
                          <li>• System control</li>
                          <li>• Credential stealing</li>
                          <li>• Backdoor creation</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                        <h4 className="font-semibold text-success mb-2">Prevention</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Antivirus software</li>
                          <li>• Regular updates</li>
                          <li>• Avoid suspicious downloads</li>
                          <li>• Email caution</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            Learning Modules
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map(({ icon: Icon, title, description, action, color }) => (
              <GlowCard 
                key={title}
                glowColor={color}
                className="p-6 cursor-pointer"
                onClick={action}
              >
                <div className="text-center space-y-4">
                  <Icon className="h-12 w-12 mx-auto text-primary" />
                  <h4 className="text-xl font-semibold text-foreground">{title}</h4>
                  <p className="text-muted-foreground">{description}</p>
                  <Button 
                    variant="outline" 
                    className="mt-4 w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      action();
                    }}
                  >
                    Explore
                  </Button>
                </div>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* Warning Section */}
      <section className="py-16 bg-destructive/5 border-y border-destructive/20">
        <div className="container mx-auto px-4 text-center">
          <AlertTriangle className="h-16 w-16 text-destructive mx-auto mb-4 animate-pulse-danger" />
          <h3 className="text-2xl font-bold text-destructive mb-4">
            Educational Purpose Only
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            This lab environment is designed for educational purposes only. All malware simulations 
            are contained within virtual machines. Never execute malware on production systems or 
            use this knowledge for malicious purposes.
          </p>
        </div>
      </section>

      {/* Quick Access */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-8">Quick Access</h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="outline" 
              onClick={() => navigate("/quiz")}
              className="gap-2"
            >
              <Brain className="h-4 w-4" />
              Take Quiz
            </Button>
            <Button 
              variant="outline" 
              onClick={() => {
                const element = document.createElement('a');
                element.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(`@echo off
:loop
start notepad
goto loop`);
                element.download = 'sample-trojan.bat';
                element.click();
              }}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Download Sample
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;