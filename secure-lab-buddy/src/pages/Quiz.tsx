import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  Brain, 
  CheckCircle, 
  XCircle, 
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Trophy,
  Target
} from "lucide-react";

interface QuizProps {
  onQuizComplete: (score: number) => void;
  onStepComplete: () => void;
}

const Quiz = ({ onQuizComplete, onStepComplete }: QuizProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const questions = [
    {
      id: 1,
      question: "What is the primary purpose of Role-Based Access Control (RBAC) in database security?",
      options: [
        "To encrypt data at rest",
        "To manage user permissions based on job functions",
        "To monitor network traffic",
        "To backup database regularly"
      ],
      correct: 1,
      explanation: "RBAC manages user permissions by assigning roles based on job functions, making access control more organized and scalable."
    },
    {
      id: 2,
      question: "Which of the following is considered the most critical database security threat?",
      options: [
        "Hardware failure",
        "SQL Injection attacks",
        "Power outage",
        "Slow query performance"
      ],
      correct: 1,
      explanation: "SQL Injection attacks are among the most critical threats as they can lead to unauthorized data access, modification, or deletion."
    },
    {
      id: 3,
      question: "What does the principle of 'Least Privilege' mean in database security?",
      options: [
        "Give all users maximum access for flexibility",
        "Grant users only the minimum permissions needed for their job",
        "Allow temporary full access when needed",
        "Restrict access to database administrators only"
      ],
      correct: 1,
      explanation: "The principle of least privilege means granting users only the minimum permissions necessary to perform their job functions."
    },
    {
      id: 4,
      question: "Which authentication method provides single sign-on capabilities in Windows environments?",
      options: [
        "SQL Server Authentication",
        "Mixed Mode Authentication",
        "Windows Authentication",
        "Certificate-based Authentication"
      ],
      correct: 2,
      explanation: "Windows Authentication leverages domain credentials and provides single sign-on capabilities in Windows environments."
    },
    {
      id: 5,
      question: "What is the primary benefit of implementing audit logging in databases?",
      options: [
        "Improving query performance",
        "Reducing storage requirements",
        "Tracking and monitoring all database activities",
        "Automating backup processes"
      ],
      correct: 2,
      explanation: "Audit logging tracks and monitors all database activities for security, compliance, and forensic analysis purposes."
    },
    {
      id: 6,
      question: "Which SQL command would you use to revoke permissions from a user?",
      options: [
        "DELETE PERMISSION",
        "REMOVE ACCESS",
        "REVOKE",
        "DROP PRIVILEGE"
      ],
      correct: 2,
      explanation: "The REVOKE command is used to remove previously granted permissions from users or roles."
    },
    {
      id: 7,
      question: "What is the recommended approach for password policies in SQL Server Authentication?",
      options: [
        "Allow users to set their own password rules",
        "Use simple passwords for ease of memory",
        "Enforce strong passwords with CHECK_POLICY = ON",
        "Disable password expiration to avoid disruption"
      ],
      correct: 2,
      explanation: "Enforcing strong passwords with CHECK_POLICY = ON ensures compliance with Windows password policy requirements."
    },
    {
      id: 8,
      question: "Which audit event category is considered most critical for security monitoring?",
      options: [
        "Data modification events",
        "Administrative changes",
        "Authentication events (login/logout)",
        "Query performance events"
      ],
      correct: 2,
      explanation: "Authentication events are critical as they track access attempts and can help detect unauthorized access attempts."
    }
  ];

  const handleAnswerSelect = (questionId: number, answer: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Calculate score and show results
      const correctAnswers = questions.reduce((count, question) => {
        const selectedIndex = parseInt(selectedAnswers[question.id] || "-1");
        return count + (selectedIndex === question.correct ? 1 : 0);
      }, 0);
      
      const finalScore = Math.round((correctAnswers / questions.length) * 100);
      setScore(finalScore);
      setShowResults(true);
      onQuizComplete(finalScore);
      onStepComplete();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "secondary";
    if (score >= 60) return "accent";
    return "destructive";
  };

  const getScoreMessage = (score: number) => {
    if (score >= 90) return { title: "Excellent!", message: "Outstanding understanding of database security concepts!" };
    if (score >= 80) return { title: "Great Job!", message: "Good grasp of database security fundamentals." };
    if (score >= 70) return { title: "Well Done!", message: "Solid understanding with room for improvement." };
    if (score >= 60) return { title: "Good Effort!", message: "Basic understanding achieved, consider reviewing the materials." };
    return { title: "Keep Learning!", message: "Review the course materials and try again." };
  };

  if (showResults) {
    const scoreInfo = getScoreMessage(score);
    
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
                <Trophy className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Quiz Complete!</span>
              </div>
              <h1 className="text-4xl font-bold mb-4">Quiz Results</h1>
            </div>

            <Card className="mb-8 animate-slide-in-right">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-6 bg-gradient-primary rounded-full w-fit">
                  <Trophy className="w-12 h-12 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">{scoreInfo.title}</CardTitle>
                <CardDescription className="text-lg">{scoreInfo.message}</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-6">
                  <div className={`text-6xl font-bold text-${getScoreColor(score)} mb-2`}>
                    {score}%
                  </div>
                  <div className="text-muted-foreground">
                    {questions.reduce((count, question) => {
                      const selectedIndex = parseInt(selectedAnswers[question.id] || "-1");
                      return count + (selectedIndex === question.correct ? 1 : 0);
                    }, 0)} out of {questions.length} questions correct
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  {questions.map((question) => {
                    const selectedIndex = parseInt(selectedAnswers[question.id] || "-1");
                    const isCorrect = selectedIndex === question.correct;
                    
                    return (
                      <div
                        key={question.id}
                        className={`p-4 rounded-lg border ${
                          isCorrect 
                            ? "bg-secondary/10 border-secondary/20" 
                            : "bg-destructive/10 border-destructive/20"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {isCorrect ? (
                            <CheckCircle className="w-5 h-5 text-secondary mt-0.5" />
                          ) : (
                            <XCircle className="w-5 h-5 text-destructive mt-0.5" />
                          )}
                          <div className="flex-1 text-left">
                            <div className="font-medium text-sm mb-2">
                              Question {question.id}: {question.question}
                            </div>
                            {!isCorrect && (
                              <div className="text-sm text-muted-foreground">
                                <div className="mb-1">
                                  <strong>Your answer:</strong> {question.options[selectedIndex] || "Not answered"}
                                </div>
                                <div className="mb-1">
                                  <strong>Correct answer:</strong> {question.options[question.correct]}
                                </div>
                                <div className="text-xs">
                                  <strong>Explanation:</strong> {question.explanation}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={handleRetry} variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Retry Quiz
                  </Button>
                  <Link to="/summary">
                    <Button className="animate-pulse-glow">
                      Continue to Summary
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
              <Brain className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Step 6 of 7</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Knowledge Assessment</h1>
            <p className="text-xl text-muted-foreground">
              Test your understanding of database security concepts
            </p>
          </div>

          {/* Progress */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm text-muted-foreground">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </CardContent>
          </Card>

          {/* Question */}
          <Card className="mb-8 animate-slide-in-right">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">Question {currentQuestion + 1}</Badge>
                <Target className="w-4 h-4 text-primary" />
              </div>
              <CardTitle className="text-xl leading-relaxed">
                {currentQ.question}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={selectedAnswers[currentQ.id] || ""}
                onValueChange={(value) => handleAnswerSelect(currentQ.id, value)}
              >
                {currentQ.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label 
                      htmlFor={`option-${index}`} 
                      className="flex-1 cursor-pointer text-sm leading-relaxed"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Button 
              variant="outline" 
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            <div className="flex items-center gap-2">
              <Link to="/audit-logging">
                <Button variant="ghost">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Audit Logging
                </Button>
              </Link>
              
              <Button 
                onClick={handleNext}
                disabled={!selectedAnswers[currentQ.id]}
                className="animate-pulse-glow"
              >
                {currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;