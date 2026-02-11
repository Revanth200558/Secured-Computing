import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  Shield, 
  Database, 
  Lock, 
  Server, 
  Users, 
  ArrowRight,
  ArrowLeft,
  CheckCircle
} from "lucide-react";

interface IntroductionProps {
  onStepComplete: () => void;
}

const Introduction = ({ onStepComplete }: IntroductionProps) => {
  const [currentAnimation, setCurrentAnimation] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const animations = [
    { icon: Database, title: "Database", description: "Your data repository" },
    { icon: Lock, title: "Security Layer", description: "Protection mechanisms" },
    { icon: Server, title: "Server", description: "Database server" },
    { icon: Users, title: "User Roles", description: "Access control" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAnimation((prev) => (prev + 1) % animations.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleComplete = () => {
    setIsCompleted(true);
    onStepComplete();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Step 1 of 7</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Database Security Implementation</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Understanding the fundamentals of database security and the importance of implementing robust protection measures.
            </p>
          </div>

          {/* Animated Introduction */}
          <Card className="mb-8 animate-slide-in-right">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-primary" />
                What is Database Security?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-lg mb-4">
                    Database security refers to the range of tools, controls, and measures designed to establish and preserve database confidentiality, integrity, and availability.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-secondary/10 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-secondary" />
                      <span><strong>Confidentiality:</strong> Preventing unauthorized access to sensitive data</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-info/10 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-info" />
                      <span><strong>Integrity:</strong> Ensuring data accuracy and consistency</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-accent/10 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span><strong>Availability:</strong> Maintaining system accessibility when needed</span>
                    </div>
                  </div>
                </div>

                {/* Animated Security Components */}
                <div className="relative h-64 bg-gradient-card rounded-lg p-6 flex items-center justify-center">
                  <div className="relative">
                    {animations.map((item, index) => (
                      <div
                        key={index}
                        className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ${
                          index === currentAnimation 
                            ? "opacity-100 scale-100 animate-bounce-gentle" 
                            : "opacity-30 scale-75"
                        }`}
                        style={{
                          transform: `rotate(${index * 90}deg) translateY(-60px) rotate(-${index * 90}deg)`,
                        }}
                      >
                        <div className="bg-primary text-primary-foreground p-4 rounded-full mb-2 shadow-glow">
                          <item.icon className="w-8 h-8" />
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-sm">{item.title}</div>
                          <div className="text-xs text-muted-foreground">{item.description}</div>
                        </div>
                      </div>
                    ))}
                    
                    {/* Center Database Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-primary/20 p-6 rounded-full animate-pulse-glow">
                        <Database className="w-12 h-12 text-primary" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Why Database Security Matters */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Why Database Security is Critical</CardTitle>
              <CardDescription>
                Understanding the importance of protecting your data assets
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-destructive/10 rounded-lg">
                  <div className="text-2xl font-bold text-destructive mb-2">$4.45M</div>
                  <div className="text-sm">Average cost of a data breach in 2023</div>
                </div>
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-accent mb-2">83%</div>
                  <div className="text-sm">Organizations experienced data breaches</div>
                </div>
                <div className="text-center p-4 bg-info/10 rounded-lg">
                  <div className="text-2xl font-bold text-info mb-2">279</div>
                  <div className="text-sm">Average days to identify a breach</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Learning Objectives */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>What You'll Learn</CardTitle>
              <CardDescription>
                By the end of this experiment, you will be able to:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-0.5" />
                    <span>Identify common database security threats and vulnerabilities</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-0.5" />
                    <span>Implement role-based access control (RBAC) systems</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-0.5" />
                    <span>Configure secure authentication mechanisms</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-0.5" />
                    <span>Set up comprehensive audit logging systems</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-0.5" />
                    <span>Apply encryption for data protection</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-0.5" />
                    <span>Develop security best practices and policies</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Link to="/">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>

            {!isCompleted ? (
              <Button onClick={handleComplete} className="animate-pulse-glow">
                Mark as Complete
                <CheckCircle className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Link to="/threats">
                <Button className="animate-pulse-glow">
                  Next: Database Threats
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

export default Introduction;