import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Link } from "react-router-dom";
import { ParticleBackground } from "@/components/ParticleBackground";
import { InteractiveCard } from "@/components/InteractiveCard";
import { useToast } from "@/hooks/use-toast";
import { 
  Shield, 
  AlertTriangle, 
  Bug, 
  Key, 
  Eye, 
  Zap,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Info,
  Target,
  TrendingUp
} from "lucide-react";

interface DatabaseThreatsProps {
  onStepComplete: () => void;
}

const DatabaseThreats = ({ onStepComplete }: DatabaseThreatsProps) => {
  const [selectedThreat, setSelectedThreat] = useState<number | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [threatAnalyzed, setThreatAnalyzed] = useState<Set<number>>(new Set());
  const [showStats, setShowStats] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const timer = setTimeout(() => setShowStats(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const threats = [
    {
      id: 1,
      icon: Bug,
      title: "SQL Injection",
      severity: "Critical",
      description: "Malicious SQL code insertion to manipulate database queries",
      example: "'; DROP TABLE users; --",
      prevention: ["Use parameterized queries", "Input validation", "Stored procedures"],
      color: "destructive"
    },
    {
      id: 2,
      icon: Key,
      title: "Unauthorized Access",
      severity: "High",
      description: "Gaining access to database without proper authentication",
      example: "Weak passwords, default credentials",
      prevention: ["Strong authentication", "Regular password updates", "Multi-factor authentication"],
      color: "accent"
    },
    {
      id: 3,
      icon: Eye,
      title: "Data Exposure",
      severity: "High",
      description: "Sensitive data accessible to unauthorized users",
      example: "Unencrypted data transmission, backup exposure",
      prevention: ["Data encryption", "Access controls", "Secure backups"],
      color: "info"
    },
    {
      id: 4,
      icon: Zap,
      title: "Privilege Escalation",
      severity: "Medium",
      description: "Users gaining higher access privileges than intended",
      example: "Exploiting system vulnerabilities for admin access",
      prevention: ["Principle of least privilege", "Regular audits", "Role segregation"],
      color: "secondary"
    }
  ];

  const handleThreatClick = (threatId: number) => {
    const isExpanding = selectedThreat !== threatId;
    setSelectedThreat(selectedThreat === threatId ? null : threatId);
    
    if (isExpanding) {
      const newAnalyzed = new Set(threatAnalyzed);
      newAnalyzed.add(threatId);
      setThreatAnalyzed(newAnalyzed);
      
      const threat = threats.find(t => t.id === threatId);
      toast({
        title: "Threat Analyzed! 🔍",
        description: `You've learned about ${threat?.title}. Understanding threats is the first step to prevention.`,
        duration: 3000,
      });
    }
  };

  const handleComplete = () => {
    if (threatAnalyzed.size === 0) {
      toast({
        title: "Analysis Required! ⚠️",
        description: "Please explore at least one threat to understand the security landscape.",
        variant: "destructive",
        duration: 4000,
      });
      return;
    }
    
    setIsCompleted(true);
    onStepComplete();
    toast({
      title: "Excellent Work! 🎉",
      description: `You've analyzed ${threatAnalyzed.size} threat${threatAnalyzed.size > 1 ? 's' : ''}. Ready for the next challenge!`,
      duration: 5000,
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical": return "destructive";
      case "High": return "accent";
      case "Medium": return "secondary";
      default: return "muted";
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-destructive/10 rounded-full px-4 py-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              <span className="text-sm font-medium">Step 2 of 7</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Database Security Threats</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Identify and understand the most common threats that can compromise your database security.
            </p>
          </div>

          {/* Threat Categories */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {threats.map((threat, index) => (
              <InteractiveCard
                key={threat.id}
                title={threat.title}
                description={threat.description}
                icon={<threat.icon className="w-5 h-5" />}
                badge={threat.severity}
                badgeVariant={getSeverityColor(threat.severity) as any}
                expandable={true}
                className={`animate-fade-in ${threatAnalyzed.has(threat.id) ? 'ring-2 ring-secondary/50' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onExpand={(expanded) => expanded && handleThreatClick(threat.id)}
              >
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                      <Target className="w-4 h-4 text-destructive" />
                      Example Attack:
                    </h4>
                    <div className="bg-muted p-3 rounded-lg font-mono text-sm border-l-4 border-destructive/50">
                      {threat.example}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-secondary" />
                      Prevention Methods:
                    </h4>
                    <ul className="space-y-2">
                      {threat.prevention.map((method, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                          <CheckCircle className="w-3 h-3 text-secondary animate-bounce-gentle" />
                          {method}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {threatAnalyzed.has(threat.id) && (
                    <div className="mt-4 p-3 bg-secondary/10 rounded-lg border border-secondary/20 animate-zoom-in">
                      <div className="flex items-center gap-2 text-secondary">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Threat Analyzed!</span>
                      </div>
                    </div>
                  )}
                </div>
              </InteractiveCard>
            ))}
          </div>

          {/* Interactive Threat Assessment */}
          <InteractiveCard
            title="Security Intelligence Dashboard"
            description="Real-time threat statistics and your analysis progress"
            icon={<TrendingUp className="w-6 h-6" />}
            badge="Live Data"
            badgeVariant="destructive"
            className="mb-8"
          >
            <div className="space-y-6">
              {/* Statistics Grid */}
              <div className={`grid md:grid-cols-3 gap-4 transition-all duration-1000 ${showStats ? 'animate-zoom-in' : 'opacity-0'}`}>
                <div className="text-center p-4 bg-destructive/10 rounded-lg border border-destructive/20 hover:shadow-lg transition-all duration-300">
                  <div className="text-2xl font-bold text-destructive mb-2 animate-pulse">95%</div>
                  <div className="text-sm">Data breaches involve injection attacks</div>
                </div>
                <div className="text-center p-4 bg-accent/10 rounded-lg border border-accent/20 hover:shadow-lg transition-all duration-300">
                  <div className="text-2xl font-bold text-accent mb-2 animate-pulse">81%</div>
                  <div className="text-sm">Attacks use stolen credentials</div>
                </div>
                <div className="text-center p-4 bg-info/10 rounded-lg border border-info/20 hover:shadow-lg transition-all duration-300">
                  <div className="text-2xl font-bold text-info mb-2 animate-pulse">$4.45M</div>
                  <div className="text-sm">Average cost of a data breach</div>
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="bg-muted/30 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Analysis Progress</span>
                  <span className="text-sm text-muted-foreground">{threatAnalyzed.size}/{threats.length} threats analyzed</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-gradient-primary h-2 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${(threatAnalyzed.size / threats.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </InteractiveCard>

          {/* Key Takeaways */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="w-6 h-6 text-primary" />
                Key Takeaways
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Common Attack Vectors:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-destructive rounded-full"></div>
                      Application-level vulnerabilities
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      Weak authentication mechanisms
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-info rounded-full"></div>
                      Unencrypted data transmission
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                      Excessive user privileges
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Defense Strategies:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      Implement multiple security layers
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      Regular security assessments
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      Employee security training
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      Continuous monitoring
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Link to="/introduction">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous: Introduction
              </Button>
            </Link>

            {!isCompleted ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant={threatAnalyzed.size > 0 ? "premium" : "default"}
                    onClick={handleComplete} 
                    className={threatAnalyzed.size > 0 ? "animate-glow-pulse" : "animate-shake"}
                    disabled={false}
                  >
                    {threatAnalyzed.size > 0 ? "Complete Analysis" : "Analyze Threats First"}
                    <CheckCircle className="w-4 h-4 ml-2" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  {threatAnalyzed.size === 0 
                    ? "Explore at least one threat to understand the security landscape" 
                    : `Great! You've analyzed ${threatAnalyzed.size} threat${threatAnalyzed.size > 1 ? 's' : ''}. Ready to continue!`
                  }
                </TooltipContent>
              </Tooltip>
            ) : (
              <Link to="/access-control">
                <Button variant="premium" className="animate-glow-pulse">
                  Next: Access Control
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatabaseThreats;