import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, CheckCircle, AlertTriangle, Lightbulb } from "lucide-react";

export const Objective = () => {
  const objectives = [
    {
      title: "Understand Trojan Mechanisms",
      description: "Learn how Trojan horse malware works, including its disguise techniques and payload delivery methods.",
      skills: ["Malware classification", "Attack vectors", "Social engineering"]
    },
    {
      title: "Safe Virtual Environment Setup",
      description: "Master the creation and configuration of isolated virtual machines for malware analysis.",
      skills: ["VM configuration", "Network isolation", "Snapshot management"]
    },
    {
      title: "Batch Script Analysis",
      description: "Develop skills in reading, understanding, and analyzing Windows batch scripts used in malware.",
      skills: ["Script interpretation", "Command analysis", "Flow control"]
    },
    {
      title: "Behavioral Observation",
      description: "Learn to observe and document malware behavior in controlled environments.",
      skills: ["Process monitoring", "File system changes", "Network activity"]
    },
    {
      title: "System Cleanup & Recovery",
      description: "Master techniques for cleaning infected systems and restoring them to secure states.",
      skills: ["Malware removal", "System restoration", "Forensic cleanup"]
    }
  ];

  const learningOutcomes = [
    "Identify common Trojan horse characteristics and behaviors",
    "Set up secure virtual environments for malware analysis",
    "Analyze and understand malicious batch scripts",
    "Document and report malware behavior patterns",
    "Apply proper cleanup and system restoration procedures",
    "Recognize social engineering tactics used in Trojan distribution"
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4 mb-8">
        <div className="flex justify-center">
          <Target className="h-12 w-12 text-cyber-green animate-pulse-glow" />
        </div>
        <h2 className="text-3xl font-bold text-cyber-green">
          Learning Objectives
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Clear, measurable goals for your cybersecurity education journey 
          through this virtual laboratory experience.
        </p>
      </div>

      <Card className="gradient-card border-cyber-green/20">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Lightbulb className="h-6 w-6 text-cyber-green" />
            <CardTitle className="text-cyber-green">Primary Learning Goals</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6">
            {objectives.map((objective, index) => (
              <div 
                key={index}
                className="border border-border rounded-lg p-4 hover:border-cyber-green/40 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyber-green/20 flex items-center justify-center mt-1">
                    <span className="text-sm font-bold text-cyber-green">{index + 1}</span>
                  </div>
                  <div className="flex-1 space-y-3">
                    <h3 className="text-lg font-semibold">{objective.title}</h3>
                    <p className="text-muted-foreground">{objective.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {objective.skills.map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex} 
                          variant="outline" 
                          className="border-cyber-green/30 text-cyber-green"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="gradient-card border-cyber-blue/20">
        <CardHeader>
          <div className="flex items-center gap-3">
            <CheckCircle className="h-6 w-6 text-cyber-blue" />
            <CardTitle className="text-cyber-blue">Expected Learning Outcomes</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {learningOutcomes.map((outcome, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-cyber-blue mt-0.5 flex-shrink-0" />
                <span className="text-sm">{outcome}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="gradient-card border-cyber-blue/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-cyber-blue text-lg">Beginner Level</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li>• Basic malware concepts</li>
              <li>• Virtual machine basics</li>
              <li>• File system understanding</li>
              <li>• Basic command line skills</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="gradient-card border-cyber-green/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-cyber-green text-lg">Intermediate Level</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li>• Script analysis techniques</li>
              <li>• Network monitoring</li>
              <li>• Process investigation</li>
              <li>• System forensics basics</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="gradient-card border-cyber-orange/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-cyber-orange text-lg">Advanced Topics</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li>• Behavioral analysis</li>
              <li>• Evasion techniques</li>
              <li>• Incident response</li>
              <li>• Threat intelligence</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="bg-warning/10 border border-warning/20 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-warning mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-warning mb-2">
              Ethical Responsibility
            </h3>
            <p className="text-muted-foreground mb-4">
              Throughout this laboratory experience, you will learn powerful techniques for analyzing malware. 
              With this knowledge comes great responsibility. You must:
            </p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Use knowledge only for defensive and educational purposes</li>
              <li>• Never create or distribute malicious software</li>
              <li>• Follow responsible disclosure practices</li>
              <li>• Respect privacy and legal boundaries</li>
              <li>• Contribute positively to cybersecurity community</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};