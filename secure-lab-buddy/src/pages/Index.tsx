import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  Shield, 
  Database, 
  Lock, 
  Users, 
  FileText, 
  Brain,
  ArrowRight,
  Star,
  Clock,
  Target
} from "lucide-react";

interface IndexProps {
  onStepComplete: (step: number) => void;
}

const Index = ({ onStepComplete }: IndexProps) => {
  const features = [
    {
      icon: Shield,
      title: "Interactive Learning",
      description: "Hands-on database security concepts with real-world examples"
    },
    {
      icon: Database,
      title: "Practical Implementation",
      description: "Step-by-step implementation of security measures"
    },
    {
      icon: Brain,
      title: "Knowledge Assessment",
      description: "Test your understanding with interactive quizzes"
    },
    {
      icon: FileText,
      title: "Comprehensive Guide",
      description: "Complete documentation and downloadable resources"
    }
  ];

  const learningPath = [
    { step: 1, title: "Introduction", description: "Overview of database security fundamentals" },
    { step: 2, title: "Threats", description: "Identify and understand security threats" },
    { step: 3, title: "Access Control", description: "Implement role-based access control" },
    { step: 4, title: "Authentication", description: "Configure secure authentication methods" },
    { step: 5, title: "Audit Logging", description: "Set up comprehensive audit trails" },
    { step: 6, title: "Assessment", description: "Test your knowledge with interactive quiz" },
    { step: 7, title: "Summary", description: "Review and download completion certificate" }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Hero Section */}
      <div className="container mx-auto px-4 pt-16 pb-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-background/10 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
              <Star className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-background">EX.NO: 13 - Database Security Implementation</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-background mb-6 leading-tight">
              Master Database
              <span className="block bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                Security Implementation
              </span>
            </h1>
            
            <p className="text-xl text-background/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              Learn essential database security concepts through interactive lessons, 
              hands-on simulations, and practical implementations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-in-right">
            <Link to="/introduction">
              <Button size="lg" className="bg-background text-primary hover:bg-background/90 shadow-glow">
                <Shield className="w-5 h-5 mr-2" />
                Start Learning
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/quiz">
              <Button size="lg" variant="outline" className="bg-background/10 border-background/20 text-background hover:bg-background/20">
                <Brain className="w-5 h-5 mr-2" />
                Take Quiz
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-md mx-auto mb-16">
            <div className="text-center">
              <div className="text-2xl font-bold text-background">7</div>
              <div className="text-sm text-background/70">Learning Modules</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-background">~45</div>
              <div className="text-sm text-background/70">Minutes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-background">100%</div>
              <div className="text-sm text-background/70">Interactive</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-background">
        <div className="container mx-auto px-4 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Learning Platform?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Designed specifically for engineering students to master database security concepts 
              through practical, hands-on learning experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-card transition-all duration-300 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Learning Path */}
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-12">Your Learning Journey</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {learningPath.map((item, index) => (
                <Card key={index} className="relative hover:shadow-card transition-all duration-300 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-bold">
                        {item.step}
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{item.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-24">
            <Card className="bg-gradient-card border-0 shadow-primary">
              <CardContent className="pt-8">
                <h3 className="text-2xl font-bold mb-4">Ready to Begin?</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Start your database security learning journey today and become proficient 
                  in implementing robust security measures.
                </p>
                <Link to="/introduction">
                  <Button size="lg" className="animate-pulse-glow">
                    <Target className="w-5 h-5 mr-2" />
                    Begin Learning Journey
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
