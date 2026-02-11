import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, BookOpen, Target, Award, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Results = () => {
  const navigate = useNavigate();

  const achievements = [
    {
      title: "Rootkit Detective",
      description: "Completed the learning module",
      icon: BookOpen,
      earned: true
    },
    {
      title: "Virtual Lab Explorer",
      description: "Finished simulation exercises",
      icon: Target,
      earned: true
    },
    {
      title: "Knowledge Master",
      description: "Scored 80% or higher on quiz",
      icon: Award,
      earned: false
    },
    {
      title: "Security Expert",
      description: "Perfect score on all assessments",
      icon: TrendingUp,
      earned: false
    }
  ];

  const learningObjectives = [
    {
      objective: "Understand what rootkits are and how they work",
      completed: true
    },
    {
      objective: "Learn about rkhunter and its capabilities",
      completed: true
    },
    {
      objective: "Explore GMER for Windows rootkit detection",
      completed: true
    },
    {
      objective: "Practice installation and configuration procedures",
      completed: true
    },
    {
      objective: "Experience scanning and threat removal processes",
      completed: true
    }
  ];

  const recommendations = [
    "Practice with real-world scenarios in a controlled environment",
    "Explore advanced rootkit detection techniques",
    "Study recent rootkit threats and attack vectors",
    "Learn about preventive security measures",
    "Consider pursuing cybersecurity certifications"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Button 
            variant="outline" 
            onClick={() => navigate("/quiz")}
            className="mb-4"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Quiz
          </Button>
          <h1 className="text-4xl font-bold mb-2">Learning Results & Progress</h1>
          <p className="text-muted-foreground">Review your achievements and next steps</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-6 h-6" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-4 p-3 rounded-lg ${
                    achievement.earned ? "bg-green-50 border border-green-200" : "bg-gray-50 border border-gray-200"
                  }`}
                >
                  <achievement.icon 
                    className={`w-8 h-8 ${
                      achievement.earned ? "text-green-600" : "text-gray-400"
                    }`} 
                  />
                  <div className="flex-1">
                    <h4 className={`font-semibold ${achievement.earned ? "text-green-800" : "text-gray-600"}`}>
                      {achievement.title}
                    </h4>
                    <p className={`text-sm ${achievement.earned ? "text-green-600" : "text-gray-500"}`}>
                      {achievement.description}
                    </p>
                  </div>
                  <Badge variant={achievement.earned ? "default" : "secondary"}>
                    {achievement.earned ? "Earned" : "Locked"}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Learning Objectives */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-6 h-6" />
                Learning Objectives
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {learningObjectives.map((objective, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                    objective.completed ? "bg-green-500" : "bg-gray-300"
                  }`}>
                    {objective.completed && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <span className={objective.completed ? "text-green-700" : "text-gray-600"}>
                    {objective.objective}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Course Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-6 h-6" />
                Course Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">What You've Learned:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Comprehensive understanding of rootkit threats</li>
                    <li>• Hands-on experience with detection tools</li>
                    <li>• Practical knowledge of security procedures</li>
                    <li>• Real-world application scenarios</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Time Invested:</h4>
                  <p className="text-sm text-muted-foreground">
                    Approximately 45-60 minutes of focused learning
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6" />
                Recommended Next Steps
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {recommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-sm">{recommendation}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="mt-12 text-center space-y-4">
          <h3 className="text-xl font-semibold">Continue Your Learning Journey</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button onClick={() => navigate("/learn")}>
              Review Learning Module
            </Button>
            <Button variant="outline" onClick={() => navigate("/simulate")}>
              Try Simulation Again
            </Button>
            <Button variant="outline" onClick={() => navigate("/quiz")}>
              Retake Quiz
            </Button>
            <Button variant="outline" onClick={() => navigate("/")}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;