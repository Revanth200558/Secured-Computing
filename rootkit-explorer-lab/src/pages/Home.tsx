import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Shield, BookOpen, Play, Award } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-mesh relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-60">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-accent/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-primary-glow/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="relative inline-block mb-8">
            <Shield className="w-24 h-24 mx-auto text-primary animate-glow-pulse" />
            <div className="absolute inset-0 w-24 h-24 mx-auto border-2 border-primary/30 rounded-full animate-ping"></div>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent leading-tight">
            Rootkit Hunter Lab
          </h1>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-6 rounded-full"></div>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
            EX.NO:12 – Defeating Malware: Master the art of detecting and eliminating rootkits using industry-standard tools
          </p>
        </div>

        {/* Navigation Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card className="group hover-lift cursor-pointer glass border-0 animate-fade-in animate-stagger-1">
            <CardContent className="p-8 text-center" onClick={() => navigate("/learn")}>
              <div className="relative mb-6">
                <BookOpen className="w-16 h-16 mx-auto text-primary group-hover:scale-110 group-hover:text-primary-glow transition-all duration-300" />
                <div className="absolute inset-0 w-16 h-16 mx-auto bg-primary/20 rounded-full blur-xl group-hover:bg-primary-glow/30 transition-all duration-300"></div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Learn</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Understand rootkits and detection tools through interactive lessons</p>
            </CardContent>
          </Card>

          <Card className="group hover-lift cursor-pointer glass border-0 animate-fade-in animate-stagger-2">
            <CardContent className="p-8 text-center" onClick={() => navigate("/simulate")}>
              <div className="relative mb-6">
                <Play className="w-16 h-16 mx-auto text-primary group-hover:scale-110 group-hover:text-primary-glow transition-all duration-300" />
                <div className="absolute inset-0 w-16 h-16 mx-auto bg-primary/20 rounded-full blur-xl group-hover:bg-primary-glow/30 transition-all duration-300"></div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Simulate</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Experience virtual rootkit detection in a safe environment</p>
            </CardContent>
          </Card>

          <Card className="group hover-lift cursor-pointer glass border-0 animate-fade-in animate-stagger-3">
            <CardContent className="p-8 text-center" onClick={() => navigate("/quiz")}>
              <div className="relative mb-6">
                <Award className="w-16 h-16 mx-auto text-primary group-hover:scale-110 group-hover:text-primary-glow transition-all duration-300" />
                <div className="absolute inset-0 w-16 h-16 mx-auto bg-primary/20 rounded-full blur-xl group-hover:bg-primary-glow/30 transition-all duration-300"></div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Quiz</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Test your knowledge with interactive assessments</p>
            </CardContent>
          </Card>

          <Card className="group hover-lift cursor-pointer glass border-0 animate-fade-in animate-stagger-4">
            <CardContent className="p-8 text-center" onClick={() => navigate("/results")}>
              <div className="relative mb-6">
                <Shield className="w-16 h-16 mx-auto text-primary group-hover:scale-110 group-hover:text-primary-glow transition-all duration-300" />
                <div className="absolute inset-0 w-16 h-16 mx-auto bg-primary/20 rounded-full blur-xl group-hover:bg-primary-glow/30 transition-all duration-300"></div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Results</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Track your progress and achievements</p>
            </CardContent>
          </Card>
        </div>

        {/* Getting Started */}
        <div className="text-center animate-fade-in-up" style={{animationDelay: '0.6s'}}>
          <Card className="glass border-0 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h2 className="text-3xl font-semibold mb-6 text-card-foreground">Ready to Start Your Journey?</h2>
              <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                Embark on an interactive learning experience that will transform you into a cybersecurity expert
              </p>
              <Button 
                size="xl" 
                variant="premium"
                onClick={() => navigate("/learn")}
                className="group"
              >
                <BookOpen className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                Begin Learning Adventure
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Home;