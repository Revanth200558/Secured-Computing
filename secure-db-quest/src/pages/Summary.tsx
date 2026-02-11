import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, Database, Lock, Hash, Shield, Key, Trophy, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const Summary = () => {
  const keyLearnings = [
    {
      icon: Database,
      title: "Transparent Data Encryption (TDE)",
      description: "Learned to implement full database encryption at rest",
      concepts: ["Database Master Key", "TDE Certificate", "Database Encryption Key", "Encryption Algorithms"],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Lock,
      title: "Column-Level Encryption",
      description: "Mastered selective encryption of sensitive data columns",
      concepts: ["Symmetric Keys", "EncryptByKey Function", "DecryptByKey Function", "Key Management"],
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Hash,
      title: "Data Integrity Verification",
      description: "Implemented hash-based integrity checking mechanisms",
      concepts: ["SHA2_256 Hashing", "HASHBYTES Function", "Integrity Verification", "Tamper Detection"],
      color: "from-green-500 to-green-600"
    }
  ];

  const securityPrinciples = [
    {
      title: "Defense in Depth",
      description: "Multiple layers of security controls protect against various attack vectors"
    },
    {
      title: "Principle of Least Privilege",
      description: "Users and applications should have minimum necessary access to encrypted data"
    },
    {
      title: "Key Management",
      description: "Proper key hierarchy and management is crucial for encryption effectiveness"
    },
    {
      title: "Data Classification",
      description: "Different sensitivity levels require appropriate encryption strategies"
    }
  ];

  const implementationSteps = [
    {
      phase: "Planning",
      activities: ["Identify sensitive data", "Choose encryption strategy", "Plan key management", "Assess performance impact"]
    },
    {
      phase: "Implementation",
      activities: ["Create master keys", "Setup certificates", "Configure encryption", "Test functionality"]
    },
    {
      phase: "Verification",
      activities: ["Verify encryption status", "Test integrity checks", "Validate performance", "Document procedures"]
    },
    {
      phase: "Maintenance",
      activities: ["Monitor encryption", "Rotate keys regularly", "Update certificates", "Review security policies"]
    }
  ];

  const bestPractices = [
    "Always backup master keys and certificates before enabling TDE",
    "Use strong passwords for database master keys (minimum 14 characters)",
    "Implement regular key rotation policies for enhanced security",
    "Monitor encryption status and performance metrics continuously",
    "Document all encryption procedures for compliance and audit purposes",
    "Test recovery procedures regularly to ensure business continuity",
    "Use AES_256 algorithm for maximum security in modern implementations",
    "Implement proper access controls for key management operations"
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mb-6 animate-pulse-glow">
            <Trophy className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Lab Summary
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive overview of database security concepts and implementations you've mastered
          </p>
        </div>

        {/* Key Learnings */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-center mb-8">Key Learning Outcomes</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {keyLearnings.map((learning, index) => {
              const Icon = learning.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 group animate-fade-in">
                  <CardHeader>
                    <div className={`w-12 h-12 bg-gradient-to-r ${learning.color} rounded-lg flex items-center justify-center mb-3 group-hover:animate-float`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{learning.title}</CardTitle>
                    <CardDescription>{learning.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {learning.concepts.map((concept, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{concept}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Security Principles */}
        <Card className="mb-12 animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-6 w-6 text-primary" />
              <span>Core Security Principles</span>
            </CardTitle>
            <CardDescription>
              Fundamental principles that guide effective database security implementation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {securityPrinciples.map((principle, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <h4 className="font-semibold mb-2 text-primary">{principle.title}</h4>
                  <p className="text-sm text-muted-foreground">{principle.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Implementation Phases */}
        <Card className="mb-12 animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Key className="h-6 w-6 text-primary" />
              <span>Implementation Phases</span>
            </CardTitle>
            <CardDescription>
              Systematic approach to implementing database security in production environments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              {implementationSteps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                    {index + 1}
                  </div>
                  <h4 className="font-semibold mb-3">{step.phase}</h4>
                  <ul className="space-y-1">
                    {step.activities.map((activity, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground">{activity}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Best Practices */}
        <Card className="mb-12 animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span>Best Practices & Recommendations</span>
            </CardTitle>
            <CardDescription>
              Industry-standard practices for secure database implementation and maintenance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {bestPractices.map((practice, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{practice}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skill Assessment */}
        <Card className="mb-12 animate-fade-in">
          <CardHeader>
            <CardTitle>Skills Assessment</CardTitle>
            <CardDescription>
              Database security competencies you've developed through this lab
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary mb-2">Advanced</div>
                <div className="text-sm font-medium mb-2">TDE Implementation</div>
                <div className="text-xs text-muted-foreground">Can implement and manage transparent data encryption</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary mb-2">Proficient</div>
                <div className="text-sm font-medium mb-2">Column Encryption</div>
                <div className="text-xs text-muted-foreground">Skilled in selective field encryption techniques</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary mb-2">Competent</div>
                <div className="text-sm font-medium mb-2">Integrity Verification</div>
                <div className="text-xs text-muted-foreground">Capable of implementing hash-based integrity checks</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="text-center animate-fade-in">
          <CardContent className="py-8">
            <h3 className="text-2xl font-bold mb-4">Ready for Assessment?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Complete your learning journey by reviewing common viva questions and preparing for 
              practical assessments in database security.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/viva">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
                  Viva Questions
                </Button>
              </Link>
              <Link to="/quiz">
                <Button size="lg" variant="outline">
                  Retake Quizzes
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Summary;