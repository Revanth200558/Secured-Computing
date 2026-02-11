import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  CheckCircle, 
  Download, 
  Trophy, 
  Star, 
  Shield,
  Database,
  Users,
  Key,
  FileText,
  Brain,
  ArrowLeft,
  Home,
  RefreshCw
} from "lucide-react";

interface SummaryProps {
  quizScore: number;
}

const Summary = ({ quizScore }: SummaryProps) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const modules = [
    {
      icon: Shield,
      title: "Introduction to Database Security",
      description: "Fundamental concepts and importance of database security",
      completed: true
    },
    {
      icon: Database,
      title: "Database Security Threats",
      description: "Common threats and attack vectors",
      completed: true
    },
    {
      icon: Users,
      title: "Access Control Implementation",
      description: "Role-based access control and user management",
      completed: true
    },
    {
      icon: Key,
      title: "Authentication Configuration",
      description: "Secure authentication methods and best practices",
      completed: true
    },
    {
      icon: FileText,
      title: "Audit Logging",
      description: "Comprehensive activity monitoring and logging",
      completed: true
    },
    {
      icon: Brain,
      title: "Knowledge Assessment",
      description: "Quiz to test understanding of concepts",
      completed: true,
      score: quizScore
    }
  ];

  const getPerformanceBadge = (score: number) => {
    if (score >= 90) return { label: "Excellent", variant: "secondary" as const };
    if (score >= 80) return { label: "Great", variant: "secondary" as const };
    if (score >= 70) return { label: "Good", variant: "default" as const };
    if (score >= 60) return { label: "Pass", variant: "default" as const };
    return { label: "Needs Review", variant: "destructive" as const };
  };

  const handleDownloadCertificate = async () => {
    setIsDownloading(true);
    
    // Simulate PDF generation
    setTimeout(() => {
      // Create a simple certificate content for download
      const certificateContent = `
DATABASE SECURITY IMPLEMENTATION CERTIFICATE

This is to certify that the learner has successfully completed the
Database Security Implementation (EX.NO: 13) learning module.

Course Coverage:
✓ Database Security Fundamentals
✓ Threat Identification and Mitigation
✓ Access Control Implementation
✓ Authentication Configuration
✓ Audit Logging Setup
✓ Knowledge Assessment

Quiz Score: ${quizScore}%
Completion Date: ${new Date().toLocaleDateString()}

This certificate demonstrates understanding of essential database
security concepts and practical implementation skills.
      `;

      const blob = new Blob([certificateContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Database_Security_Certificate.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setIsDownloading(false);
    }, 2000);
  };

  const performanceBadge = getPerformanceBadge(quizScore);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-4 py-2 mb-4">
              <Trophy className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium">Learning Complete!</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Course Summary & Certificate</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Congratulations! You've completed the Database Security Implementation course.
            </p>
          </div>

          {/* Achievement Summary */}
          <Card className="mb-8 bg-gradient-card border-0 shadow-primary animate-slide-in-right">
            <CardContent className="pt-8">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="mx-auto mb-4 p-4 bg-secondary/20 rounded-full w-fit">
                    <CheckCircle className="w-8 h-8 text-secondary" />
                  </div>
                  <div className="text-2xl font-bold mb-2">6/6</div>
                  <div className="text-sm text-muted-foreground">Modules Completed</div>
                </div>
                <div>
                  <div className="mx-auto mb-4 p-4 bg-primary/20 rounded-full w-fit">
                    <Brain className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-2xl font-bold mb-2">{quizScore}%</div>
                  <div className="text-sm text-muted-foreground">Quiz Score</div>
                </div>
                <div>
                  <div className="mx-auto mb-4 p-4 bg-accent/20 rounded-full w-fit">
                    <Star className="w-8 h-8 text-accent" />
                  </div>
                  <div className="text-2xl font-bold mb-2">
                    <Badge variant={performanceBadge.variant}>{performanceBadge.label}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">Performance</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Module Completion Overview */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-secondary" />
                Learning Modules Completed
              </CardTitle>
              <CardDescription>
                Comprehensive overview of all completed learning modules
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {modules.map((module, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="p-2 bg-secondary/20 rounded-lg">
                      <module.icon className="w-5 h-5 text-secondary" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm">{module.title}</div>
                      <div className="text-xs text-muted-foreground">{module.description}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {module.score && (
                        <Badge variant="outline" className="text-xs">
                          {module.score}%
                        </Badge>
                      )}
                      <CheckCircle className="w-4 h-4 text-secondary" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Key Learning Outcomes */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-6 h-6 text-accent" />
                Key Learning Outcomes
              </CardTitle>
              <CardDescription>
                Skills and knowledge you've acquired through this course
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Technical Skills:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      <span className="text-sm">Implement role-based access control (RBAC)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      <span className="text-sm">Configure secure authentication methods</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      <span className="text-sm">Set up comprehensive audit logging</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      <span className="text-sm">Identify and mitigate security threats</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Security Knowledge:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      <span className="text-sm">Database security best practices</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      <span className="text-sm">Threat landscape understanding</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      <span className="text-sm">Compliance and regulatory requirements</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      <span className="text-sm">Security monitoring and incident response</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Certificate Download */}
          <Card className="mb-8 bg-gradient-primary text-primary-foreground">
            <CardContent className="pt-8 text-center">
              <div className="mx-auto mb-6 p-6 bg-primary-foreground/20 rounded-full w-fit">
                <Trophy className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Download Your Certificate</h3>
              <p className="mb-6 opacity-90">
                Get your completion certificate as proof of your database security knowledge and skills.
              </p>
              <Button
                onClick={handleDownloadCertificate}
                disabled={isDownloading}
                variant="secondary"
                size="lg"
                className="animate-pulse-glow"
              >
                {isDownloading ? (
                  <>
                    <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                    Generating Certificate...
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5 mr-2" />
                    Download Certificate
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>What's Next?</CardTitle>
              <CardDescription>
                Continue your cybersecurity learning journey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-info/10 rounded-lg">
                  <Database className="w-8 h-8 mx-auto mb-2 text-info" />
                  <h4 className="font-semibold mb-2">Advanced Security</h4>
                  <p className="text-sm text-muted-foreground">
                    Explore advanced database security topics like encryption and data masking
                  </p>
                </div>
                <div className="text-center p-4 bg-secondary/10 rounded-lg">
                  <Shield className="w-8 h-8 mx-auto mb-2 text-secondary" />
                  <h4 className="font-semibold mb-2">Network Security</h4>
                  <p className="text-sm text-muted-foreground">
                    Learn about network security and infrastructure protection
                  </p>
                </div>
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <Key className="w-8 h-8 mx-auto mb-2 text-accent" />
                  <h4 className="font-semibold mb-2">Compliance</h4>
                  <p className="text-sm text-muted-foreground">
                    Study regulatory compliance frameworks like GDPR and HIPAA
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Link to="/quiz">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Quiz
              </Button>
            </Link>

            <Link to="/">
              <Button className="animate-pulse-glow">
                <Home className="w-4 h-4 mr-2" />
                Return to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;