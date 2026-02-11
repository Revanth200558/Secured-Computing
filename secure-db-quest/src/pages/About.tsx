import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Shield, Database, Lock, Key, Hash, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const objectives = [
    "Understand Transparent Data Encryption (TDE) implementation",
    "Learn column-level encryption techniques",
    "Master data integrity verification using hashing",
    "Implement database security best practices",
    "Configure encryption keys and certificates"
  ];

  const concepts = [
    {
      icon: Database,
      title: "Transparent Data Encryption (TDE)",
      description: "Encrypt entire database files, protecting data at rest without changing application code.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Lock,
      title: "Column-Level Encryption",
      description: "Selective encryption of sensitive columns using symmetric keys for granular security.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Hash,
      title: "Data Integrity Verification",
      description: "Use cryptographic hashing to detect unauthorized data modifications.",
      color: "from-green-500 to-green-600"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mb-6 animate-pulse-glow">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            EX.NO:14 – Database Security Lab
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Master the implementation of encryption and integrity control in SQL Server databases 
            through hands-on virtual laboratory experiments.
          </p>
        </div>

        {/* Lab Overview */}
        <Card className="mb-8 animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Database className="h-6 w-6 text-primary" />
              <span>Laboratory Overview</span>
            </CardTitle>
            <CardDescription>
              This virtual laboratory provides comprehensive hands-on experience with database security mechanisms
            </CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3 text-lg">What You'll Learn</h3>
              <ul className="space-y-2">
                {objectives.map((objective, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-lg">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">SQL Server</Badge>
                <Badge variant="outline">T-SQL</Badge>
                <Badge variant="outline">TDE</Badge>
                <Badge variant="outline">Symmetric Encryption</Badge>
                <Badge variant="outline">Hashing</Badge>
                <Badge variant="outline">Certificates</Badge>
                <Badge variant="outline">Database Master Key</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Concepts */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-center mb-8">Key Security Concepts</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {concepts.map((concept, index) => {
              const Icon = concept.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 group animate-fade-in">
                  <CardHeader>
                    <div className={`w-12 h-12 bg-gradient-to-r ${concept.color} rounded-lg flex items-center justify-center mb-3 group-hover:animate-float`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{concept.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {concept.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Lab Structure */}
        <Card className="mb-8 animate-fade-in">
          <CardHeader>
            <CardTitle>Laboratory Structure</CardTitle>
            <CardDescription>Your learning journey through database security</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">1</div>
                <h4 className="font-medium">Setup & Theory</h4>
                <p className="text-sm text-muted-foreground mt-1">Learn concepts</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">2</div>
                <h4 className="font-medium">Hands-on Steps</h4>
                <p className="text-sm text-muted-foreground mt-1">Execute commands</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">3</div>
                <h4 className="font-medium">Knowledge Quiz</h4>
                <p className="text-sm text-muted-foreground mt-1">Test understanding</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">4</div>
                <h4 className="font-medium">Viva Questions</h4>
                <p className="text-sm text-muted-foreground mt-1">Exam preparation</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center animate-fade-in">
          <h2 className="text-2xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-muted-foreground mb-6">
            Begin your journey into database security with our interactive step-by-step guide.
          </p>
          <Link to="/steps">
            <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
              Start Lab Experiment
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;