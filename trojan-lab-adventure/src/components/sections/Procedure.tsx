import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  PlayCircle, 
  CheckCircle, 
  AlertTriangle, 
  Monitor, 
  Shield,
  Download,
  Settings,
  Eye,
  RotateCcw,
  Trash2
} from "lucide-react";

export const Procedure = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const steps = [
    {
      id: 1,
      title: "Virtual Machine Setup",
      icon: Monitor,
      duration: "15-20 minutes",
      difficulty: "Beginner",
      description: "Create and configure a secure virtual machine environment",
      details: [
        "Download and install VirtualBox or VMware",
        "Create a new virtual machine with Windows OS",
        "Allocate appropriate resources (2GB RAM, 20GB storage)",
        "Install Windows in the virtual machine",
        "Disable Windows Defender temporarily for testing",
        "Configure network settings for isolation"
      ],
      warnings: [
        "Never run malware on your host system",
        "Ensure VM is properly isolated from network",
        "Keep VM snapshots for easy restoration"
      ]
    },
    {
      id: 2,
      title: "Environment Preparation",
      icon: Settings,
      duration: "10 minutes",
      difficulty: "Beginner",
      description: "Prepare the virtual environment for safe malware analysis",
      details: [
        "Create a clean snapshot of the VM",
        "Install process monitoring tools (Process Monitor, Process Explorer)",
        "Set up network monitoring (Wireshark if needed)",
        "Create a dedicated folder for malware samples",
        "Configure system for detailed logging",
        "Prepare documentation tools (notepad, screenshots)"
      ],
      warnings: [
        "Always work from a known clean snapshot",
        "Document all changes for analysis",
        "Keep monitoring tools ready before execution"
      ]
    },
    {
      id: 3,
      title: "Code Analysis",
      icon: Eye,
      duration: "15 minutes",
      difficulty: "Intermediate",
      description: "Examine the Trojan batch script before execution",
      details: [
        "Open the batch file in a text editor",
        "Analyze each command and its purpose",
        "Identify potentially malicious behaviors",
        "Document expected system changes",
        "Note file system modifications",
        "Understand the script's flow and logic"
      ],
      warnings: [
        "Never execute unknown scripts without analysis",
        "Understand each command before proceeding",
        "Be prepared for system changes"
      ]
    },
    {
      id: 4,
      title: "Controlled Execution",
      icon: PlayCircle,
      duration: "5-10 minutes",
      difficulty: "Intermediate",
      description: "Execute the Trojan script in the controlled environment",
      details: [
        "Start monitoring tools (Process Monitor, Task Manager)",
        "Execute the batch file from command prompt",
        "Observe immediate system behavior",
        "Document opened applications and processes",
        "Monitor network activity if applicable",
        "Take screenshots of unusual behavior"
      ],
      warnings: [
        "Monitor system resources during execution",
        "Be ready to stop execution if needed",
        "Document everything in real-time"
      ]
    },
    {
      id: 5,
      title: "Behavior Analysis",
      icon: Eye,
      duration: "20 minutes",
      difficulty: "Advanced",
      description: "Analyze the malware's behavior and system impact",
      details: [
        "Review process creation and termination",
        "Analyze file system modifications",
        "Check network connections and traffic",
        "Examine registry changes (if any)",
        "Document persistence mechanisms",
        "Identify potential data exfiltration"
      ],
      warnings: [
        "Look for hidden or disguised processes",
        "Check for scheduled tasks or startup entries",
        "Monitor for delayed or triggered behaviors"
      ]
    },
    {
      id: 6,
      title: "System Cleanup",
      icon: Trash2,
      duration: "10 minutes",
      difficulty: "Beginner",
      description: "Clean the system and restore to secure state",
      details: [
        "Stop all malicious processes manually",
        "Delete created files and folders",
        "Remove any registry modifications",
        "Clear temporary files and caches",
        "Restart the virtual machine",
        "Verify system is clean"
      ],
      warnings: [
        "Some changes may require safe mode cleanup",
        "Check for hidden or system files",
        "Verify all malicious processes are terminated"
      ]
    },
    {
      id: 7,
      title: "Restoration & Documentation",
      icon: RotateCcw,
      duration: "15 minutes",
      difficulty: "Beginner",
      description: "Restore VM to clean state and document findings",
      details: [
        "Restore VM to the clean snapshot",
        "Compile analysis documentation",
        "Create behavior timeline",
        "Document IOCs (Indicators of Compromise)",
        "Write mitigation recommendations",
        "Save all evidence and screenshots"
      ],
      warnings: [
        "Ensure complete restoration to clean state",
        "Keep detailed records for future reference",
        "Verify no persistence across reboots"
      ]
    }
  ];

  const markStepComplete = (stepIndex: number) => {
    if (!completedSteps.includes(stepIndex)) {
      setCompletedSteps([...completedSteps, stepIndex]);
    }
  };

  const resetProgress = () => {
    setCurrentStep(0);
    setCompletedSteps([]);
  };

  const progressPercentage = (completedSteps.length / steps.length) * 100;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4 mb-8">
        <div className="flex justify-center">
          <PlayCircle className="h-12 w-12 text-cyber-blue animate-float" />
        </div>
        <h2 className="text-3xl font-bold text-cyber-blue">
          Step-by-Step Procedure
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Follow this comprehensive guide to safely analyze Trojan malware 
          in a controlled virtual environment.
        </p>
      </div>

      {/* Progress Overview */}
      <Card className="gradient-card border-cyber-green/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-cyber-green" />
              <CardTitle className="text-cyber-green">Progress Overview</CardTitle>
            </div>
            <Button variant="outline" onClick={resetProgress}>
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Completed Steps</span>
              <span className="text-cyber-green font-semibold">
                {completedSteps.length} / {steps.length}
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
            <div className="flex justify-center gap-2">
              <Badge variant="outline" className="border-cyber-green text-cyber-green">
                {Math.round(progressPercentage)}% Complete
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step Navigation */}
      <div className="flex flex-wrap gap-2 justify-center">
        {steps.map((step, index) => (
          <Button
            key={step.id}
            variant={
              completedSteps.includes(index) ? "cyber" :
              currentStep === index ? "glow" : "outline"
            }
            size="sm"
            onClick={() => setCurrentStep(index)}
            className="min-w-12"
          >
            {completedSteps.includes(index) ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              step.id
            )}
          </Button>
        ))}
      </div>

      {/* Current Step Detail */}
      <Card className="gradient-card border-cyber-blue/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {React.createElement(steps[currentStep].icon, { 
                className: "h-6 w-6 text-cyber-blue" 
              })}
              <div>
                <CardTitle className="text-cyber-blue">
                  Step {steps[currentStep].id}: {steps[currentStep].title}
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  {steps[currentStep].description}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="border-cyber-blue text-cyber-blue">
                {steps[currentStep].duration}
              </Badge>
              <Badge variant="outline" className="border-cyber-green text-cyber-green">
                {steps[currentStep].difficulty}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-3 text-cyber-green">Detailed Instructions:</h4>
              <ol className="space-y-2">
                {steps[currentStep].details.map((detail, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyber-green/20 text-cyber-green text-sm font-semibold flex items-center justify-center mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-sm">{detail}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                <div>
                  <h4 className="font-semibold text-warning mb-2">Safety Warnings:</h4>
                  <ul className="space-y-1">
                    {steps[currentStep].warnings.map((warning, index) => (
                      <li key={index} className="text-sm text-muted-foreground">
                        • {warning}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
              >
                Previous Step
              </Button>
              
              <Button 
                variant="cyber" 
                onClick={() => markStepComplete(currentStep)}
                disabled={completedSteps.includes(currentStep)}
              >
                {completedSteps.includes(currentStep) ? (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    Completed
                  </>
                ) : (
                  "Mark Complete"
                )}
              </Button>
              
              <Button 
                variant="outline" 
                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                disabled={currentStep === steps.length - 1}
              >
                Next Step
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Reference */}
      <Card className="gradient-card border-cyber-green/20">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Download className="h-6 w-6 text-cyber-green" />
            <CardTitle className="text-cyber-green">Quick Reference</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div>
              <h5 className="font-semibold mb-2 text-cyber-blue">Essential Tools:</h5>
              <ul className="space-y-1 text-muted-foreground">
                <li>• VirtualBox/VMware</li>
                <li>• Process Monitor</li>
                <li>• Task Manager</li>
                <li>• Text Editor</li>
                <li>• Screenshot Tool</li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-2 text-cyber-green">Key Commands:</h5>
              <ul className="space-y-1 text-muted-foreground font-mono text-xs">
                <li>• tasklist</li>
                <li>• netstat -an</li>
                <li>• dir /a:h</li>
                <li>• taskkill /f /pid [PID]</li>
                <li>• sfc /scannow</li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-2 text-warning">Safety Reminders:</h5>
              <ul className="space-y-1 text-muted-foreground">
                <li>• VM isolation only</li>
                <li>• Regular snapshots</li>
                <li>• Document everything</li>
                <li>• No network access</li>
                <li>• Clean restoration</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};