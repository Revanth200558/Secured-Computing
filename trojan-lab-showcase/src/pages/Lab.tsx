import { useState } from "react";
import { ChevronLeft, ChevronRight, Play, Square, AlertTriangle, Monitor, Code, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import GlowCard from "@/components/UI/GlowCard";
import CodeBlock from "@/components/UI/CodeBlock";
import vmSetup from "@/assets/vm-setup.jpg";
import codeLab from "@/assets/code-lab.jpg";

const Lab = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const labSteps = [
    {
      id: 0,
      title: "Virtual Machine Setup",
      icon: Monitor,
      description: "Configure a safe virtual environment for malware testing",
      image: vmSetup,
      content: {
        overview: "Setting up an isolated virtual machine is crucial for safe malware analysis. This prevents any potential damage to your host system.",
        instructions: [
          "Download and install VirtualBox or VMware",
          "Create a new Windows virtual machine",
          "Allocate 2GB RAM and 20GB storage",
          "Install Windows in the VM",
          "Create a snapshot for easy restoration"
        ],
        code: `# VirtualBox VM Creation Commands
VBoxManage createvm --name "MalwareLab" --ostype Windows10_64 --register
VBoxManage modifyvm "MalwareLab" --memory 2048 --cpus 2 --vram 128
VBoxManage createhd --filename "MalwareLab.vdi" --size 20480
VBoxManage modifyvm "MalwareLab" --hda "MalwareLab.vdi"`,
        tips: [
          "Always use snapshots before testing",
          "Disable network sharing if not needed",
          "Use a disposable OS installation"
        ]
      }
    },
    {
      id: 1,
      title: "Create Trojan Script",
      icon: Code,
      description: "Write a harmless batch script that demonstrates Trojan behavior",
      image: codeLab,
      content: {
        overview: "We'll create a simple batch script that opens multiple applications to simulate malicious behavior without causing actual harm.",
        instructions: [
          "Open Notepad in your virtual machine",
          "Copy the provided batch script code",
          "Save the file as 'Trojan.bat'",
          "Ensure file extension is .bat",
          "Place it in an easily accessible location"
        ],
        code: `@echo off
title System Optimizer
echo Optimizing system performance...
echo Please wait while we enhance your system...
:loop
start notepad
start calc
start mspaint
timeout /t 2 >nul
goto loop`,
        tips: [
          "This script opens programs repeatedly",
          "It mimics resource-consuming malware",
          "Easy to terminate via Task Manager"
        ]
      }
    },
    {
      id: 2,
      title: "Execute the Trojan",
      icon: Play,
      description: "Run the batch file and observe system behavior",
      content: {
        overview: "Execute the Trojan script and monitor how it affects system performance and behavior.",
        instructions: [
          "Navigate to the saved Trojan.bat file",
          "Double-click to execute the script",
          "Observe multiple applications opening",
          "Monitor system resource usage",
          "Notice the performance degradation"
        ],
        code: `# What happens when executed:
1. Command prompt window appears
2. Multiple Notepad instances open
3. Calculator applications launch
4. Paint programs start
5. System resources consumed rapidly`,
        tips: [
          "Resources will spike quickly",
          "System may become unresponsive",
          "This simulates real malware behavior"
        ]
      }
    },
    {
      id: 3,
      title: "Monitor System Impact",
      icon: AlertTriangle,
      description: "Analyze the effects on CPU, memory, and system performance",
      content: {
        overview: "Use Task Manager to observe how the malware affects system resources and performance.",
        instructions: [
          "Press Ctrl+Shift+Esc to open Task Manager",
          "Navigate to the Performance tab",
          "Observe CPU usage climbing",
          "Check memory consumption",
          "Note the increasing process count"
        ],
        code: `# Expected System Impact:
CPU Usage: 50-80% increase
Memory Usage: Rapid growth
Process Count: +10-20 new processes
Disk Activity: Increased I/O operations
Network: Potential communication attempts`,
        tips: [
          "Task Manager shows real-time impact",
          "Multiple processes from same source",
          "System responsiveness decreases"
        ]
      }
    },
    {
      id: 4,
      title: "Terminate Malicious Process",
      icon: Square,
      description: "Stop the Trojan using Task Manager",
      content: {
        overview: "Learn how to identify and terminate malicious processes using Windows Task Manager.",
        instructions: [
          "In Task Manager, go to Processes tab",
          "Find 'Trojan.bat' or 'cmd.exe' processes",
          "Select the malicious process",
          "Click 'End Task' button",
          "Confirm termination in the dialog"
        ],
        code: `# Process Termination Steps:
1. Identify suspicious processes
2. Check process tree/parent-child relationships
3. End root process (Trojan.bat)
4. Clean up child processes
5. Verify system stability`,
        tips: [
          "Target the root process first",
          "Some processes may respawn",
          "Monitor for complete cleanup"
        ]
      }
    },
    {
      id: 5,
      title: "System Recovery",
      icon: Shield,
      description: "Restore the virtual machine to its clean state",
      content: {
        overview: "Use VM snapshots to quickly restore the system to its pre-infection state.",
        instructions: [
          "Power down the virtual machine",
          "Access VM snapshot management",
          "Select the clean snapshot",
          "Restore to snapshot state",
          "Verify system is clean"
        ],
        code: `# VirtualBox Snapshot Restoration
VBoxManage snapshot "MalwareLab" restore "CleanState"
VBoxManage startvm "MalwareLab"

# VMware Snapshot Restoration
vmrun revertToSnapshot "MalwareLab.vmx" "CleanState"
vmrun start "MalwareLab.vmx"`,
        tips: [
          "Always create snapshots before testing",
          "Name snapshots descriptively",
          "Test restoration process beforehand"
        ]
      }
    }
  ];

  const currentStepData = labSteps[currentStep];
  const progress = ((currentStep + 1) / labSteps.length) * 100;

  const handleNext = () => {
    if (currentStep < labSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const markStepComplete = () => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }
  };

  const simulateExecution = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      markStepComplete();
    }, 3000);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
            Virtual Trojan Lab
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            Safe, step-by-step simulation of Trojan malware behavior
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Progress</span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Step Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2 p-2 bg-card rounded-lg border">
            {labSteps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setCurrentStep(index)}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  index === currentStep
                    ? 'bg-primary text-primary-foreground'
                    : completedSteps.includes(index)
                    ? 'bg-success text-success-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {completedSteps.includes(index) ? '✓' : index + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          <GlowCard 
            glowColor={completedSteps.includes(currentStep) ? "success" : "primary"}
            className="mb-8"
          >
            <CardHeader>
              <div className="flex items-center gap-4">
                <currentStepData.icon className="h-8 w-8 text-primary" />
                <div>
                  <CardTitle className="text-2xl">
                    Step {currentStep + 1}: {currentStepData.title}
                  </CardTitle>
                  <p className="text-muted-foreground mt-1">
                    {currentStepData.description}
                  </p>
                </div>
                {completedSteps.includes(currentStep) && (
                  <CheckCircle className="h-6 w-6 text-success ml-auto" />
                )}
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Step Image */}
              {currentStepData.image && (
                <div className="rounded-lg overflow-hidden">
                  <img 
                    src={currentStepData.image} 
                    alt={currentStepData.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
              )}

              {/* Overview */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-foreground">Overview</h3>
                <p className="text-muted-foreground">{currentStepData.content.overview}</p>
              </div>

              {/* Instructions */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-foreground">Instructions</h3>
                <ol className="space-y-2">
                  {currentStepData.content.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground">{instruction}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Code Block */}
              {currentStepData.content.code && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-foreground">Code/Commands</h3>
                  <CodeBlock 
                    code={currentStepData.content.code}
                    title={`${currentStepData.title} - Implementation`}
                  />
                </div>
              )}

              {/* Tips */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-foreground">Tips & Notes</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {currentStepData.content.tips.map((tip, index) => (
                    <Alert key={index} className="border-warning/20 bg-warning/5">
                      <AlertTriangle className="h-4 w-4 text-warning" />
                      <AlertDescription className="text-sm">{tip}</AlertDescription>
                    </Alert>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                {currentStep === 2 && (
                  <Button
                    onClick={simulateExecution}
                    disabled={isSimulating}
                    className="bg-gradient-to-r from-destructive to-warning text-white"
                  >
                    {isSimulating ? "Executing..." : "Simulate Execution"}
                  </Button>
                )}
                
                <Button
                  onClick={markStepComplete}
                  variant="outline"
                  className="border-success/50 hover:bg-success/10"
                  disabled={completedSteps.includes(currentStep)}
                >
                  {completedSteps.includes(currentStep) ? "Completed ✓" : "Mark Complete"}
                </Button>
              </div>
            </CardContent>
          </GlowCard>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              variant="outline"
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Step {currentStep + 1} of {labSteps.length}
              </p>
            </div>

            <Button
              onClick={handleNext}
              disabled={currentStep === labSteps.length - 1}
              className="gap-2"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Completion Message */}
        {currentStep === labSteps.length - 1 && (
          <div className="mt-12 text-center">
            <GlowCard glowColor="success" className="p-8 max-w-2xl mx-auto">
              <Shield className="h-16 w-16 text-success mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Lab Complete!
              </h3>
              <p className="text-muted-foreground mb-6">
                You've successfully completed the Trojan malware simulation. 
                Test your knowledge with our quiz!
              </p>
              <Button 
                size="lg"
                onClick={() => window.location.href = "/quiz"}
                className="bg-gradient-to-r from-success to-primary"
              >
                Take Final Quiz
              </Button>
            </GlowCard>
          </div>
        )}
      </div>
    </div>
  );
};

export default Lab;