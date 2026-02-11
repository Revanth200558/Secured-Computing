import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shield, Database, Lock, Hash, PlayCircle, BookOpen, Trophy, MessageCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  const features = [
    {
      icon: Database,
      title: "Transparent Data Encryption",
      description: "Learn to implement full database encryption at rest with TDE",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Lock,
      title: "Column-Level Encryption",
      description: "Master selective encryption of sensitive data columns",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Hash,
      title: "Data Integrity Verification",
      description: "Implement hash-based integrity checking mechanisms",
      color: "from-green-500 to-green-600"
    }
  ];

  const stats = [
    { number: "11", label: "Interactive Steps", icon: BookOpen },
    { number: "15", label: "Quiz Questions", icon: Trophy },
    { number: "16", label: "Viva Questions", icon: MessageCircle },
    { number: "100%", label: "Hands-on Learning", icon: CheckCircle }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <div className="mx-auto w-24 h-24 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mb-8 animate-pulse-glow">
              <Shield className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-6">
              Virtual DB Security Lab
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Master database security through interactive learning. Implement encryption, 
              integrity control, and security best practices in a hands-on virtual laboratory.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/about">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-lg px-8 py-3">
                  <PlayCircle className="h-5 w-5 mr-2" />
                  Start Lab Experience
                </Button>
              </Link>
              <Link to="/steps">
                <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                  View Lab Steps
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What You'll Learn</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive database security concepts through practical implementation
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 group animate-fade-in border-2 hover:border-primary/20">
                  <CardHeader>
                    <div className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:animate-float`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Interactive Learning Experience</h2>
            <p className="text-xl text-muted-foreground">
              Engaging content designed for comprehensive understanding
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 animate-fade-in">
                  <CardContent className="py-8">
                    <div className="mx-auto w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Learning Journey</h2>
            <p className="text-xl text-muted-foreground">
              Follow a structured path from basics to advanced concepts
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 animate-fade-in">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                1
              </div>
              <h3 className="font-semibold text-lg mb-2">Learn Concepts</h3>
              <p className="text-muted-foreground text-sm">Understand security fundamentals and theory</p>
            </Card>
            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 animate-fade-in">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                2
              </div>
              <h3 className="font-semibold text-lg mb-2">Practice Steps</h3>
              <p className="text-muted-foreground text-sm">Execute hands-on lab exercises</p>
            </Card>
            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 animate-fade-in">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                3
              </div>
              <h3 className="font-semibold text-lg mb-2">Test Knowledge</h3>
              <p className="text-muted-foreground text-sm">Take interactive quizzes</p>
            </Card>
            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 animate-fade-in">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                4
              </div>
              <h3 className="font-semibold text-lg mb-2">Prepare Exam</h3>
              <p className="text-muted-foreground text-sm">Review viva questions</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <CardContent className="py-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Begin?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Start your journey into database security with our comprehensive virtual laboratory.
                Master encryption, integrity control, and security best practices.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/about">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-lg px-8 py-3">
                    Explore Lab Overview
                  </Button>
                </Link>
                <Link to="/steps">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                    Jump to Lab Steps
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
