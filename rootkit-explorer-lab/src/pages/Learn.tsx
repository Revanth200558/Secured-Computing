import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Shield, Terminal, Search, Trash2 } from "lucide-react";
import StepByStep from "@/components/StepByStep";

const Learn = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  const learningSteps = [
    {
      title: "What are Rootkits?",
      icon: Shield,
      content: "Rootkits are malicious software designed to hide their presence on infected systems. They operate at the deepest levels of the operating system, making them extremely difficult to detect and remove.",
      details: [
        "Hide processes, files, and network connections",
        "Maintain persistent access to compromised systems",
        "Often used by cybercriminals for data theft",
        "Can survive system reboots and antivirus scans"
      ]
    },
    {
      title: "Introduction to rkhunter",
      icon: Search,
      content: "Rootkit Hunter (rkhunter) is an open-source security tool that scans for rootkits, backdoors, and other local exploits on Unix-like systems.",
      details: [
        "Scans for known rootkit signatures",
        "Checks system commands for modifications",
        "Monitors file integrity",
        "Detects suspicious network activity"
      ]
    },
    {
      title: "Introduction to GMER",
      icon: Terminal,
      content: "GMER is a Windows-based application that detects and removes rootkits. It provides real-time protection and deep system scanning capabilities.",
      details: [
        "Real-time rootkit detection",
        "Registry monitoring",
        "Process and module scanning",
        "Network activity analysis"
      ]
    },
    {
      title: "Installation Process",
      icon: Terminal,
      content: "Learn how to properly install and configure rootkit detection tools on your system.",
      details: [
        "Download from official sources only",
        "Verify checksums for integrity",
        "Run with administrator privileges",
        "Update signature databases regularly"
      ]
    },
    {
      title: "Scanning & Removal",
      icon: Trash2,
      content: "Master the process of scanning for rootkits and safely removing detected threats.",
      details: [
        "Perform full system scans",
        "Analyze scan results carefully",
        "Quarantine suspicious files",
        "Remove confirmed threats safely"
      ]
    }
  ];

  const nextStep = () => {
    if (currentStep < learningSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Button 
            variant="outline" 
            onClick={() => navigate("/")}
            className="mb-4"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          <h1 className="text-4xl font-bold mb-2">Learning Module</h1>
          <p className="text-muted-foreground">Step-by-step guide to rootkit detection and removal</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Progress Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {learningSteps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-all ${
                      index === currentStep
                        ? "bg-primary text-primary-foreground"
                        : index < currentStep
                        ? "bg-secondary text-secondary-foreground"
                        : "bg-muted"
                    }`}
                    onClick={() => setCurrentStep(index)}
                  >
                    <step.icon className="w-5 h-5 mr-3" />
                    <span className="text-sm font-medium">{step.title}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <StepByStep step={learningSteps[currentStep]} stepNumber={currentStep + 1} />
            
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              
              {currentStep === learningSteps.length - 1 ? (
                <Button onClick={() => navigate("/simulate")}>
                  Start Simulation
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={nextStep}>
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learn;