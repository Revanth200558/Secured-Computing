import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, CheckCircle, XCircle, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const Quiz = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      question: "What is the primary purpose of a rootkit?",
      options: [
        "To improve system performance",
        "To hide malicious activities from detection",
        "To provide system backup functionality",
        "To enhance network security"
      ],
      correctAnswer: 1,
      explanation: "Rootkits are designed to hide their presence and malicious activities from system administrators and security software."
    },
    {
      id: 2,
      question: "Which command is used to perform a rootkit scan with rkhunter?",
      options: [
        "rkhunter --scan",
        "rkhunter --check",
        "rkhunter --detect",
        "rkhunter --find"
      ],
      correctAnswer: 1,
      explanation: "The '--check' option performs a comprehensive rootkit scan using rkhunter."
    },
    {
      id: 3,
      question: "What does GMER primarily detect?",
      options: [
        "Network vulnerabilities only",
        "Email spam",
        "Rootkits and malware on Windows systems",
        "Software license violations"
      ],
      correctAnswer: 2,
      explanation: "GMER is specifically designed to detect and remove rootkits and malware on Windows systems."
    },
    {
      id: 4,
      question: "Why are rootkits particularly dangerous?",
      options: [
        "They consume too much disk space",
        "They slow down internet connection",
        "They operate at kernel level and are hard to detect",
        "They only affect older operating systems"
      ],
      correctAnswer: 2,
      explanation: "Rootkits operate at the kernel level, giving them deep system access and making them extremely difficult to detect and remove."
    },
    {
      id: 5,
      question: "What should you do before installing rootkit detection tools?",
      options: [
        "Disable all antivirus software permanently",
        "Download from unofficial sources for latest versions",
        "Verify checksums and download from official sources",
        "Install multiple detection tools simultaneously"
      ],
      correctAnswer: 2,
      explanation: "Always verify checksums and download from official sources to ensure the integrity and authenticity of security tools."
    }
  ];

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizCompleted(true);
      setShowResult(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    return selectedAnswers.reduce((score, answer, index) => {
      return score + (answer === questions[index].correctAnswer ? 1 : 0);
    }, 0);
  };

  const getScoreColor = (score: number) => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  if (showResult) {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <Award className={`w-16 h-16 mx-auto mb-4 ${getScoreColor(score)}`} />
                <CardTitle className="text-3xl">Quiz Completed!</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className={`text-6xl font-bold ${getScoreColor(score)}`}>
                    {percentage}%
                  </div>
                  <p className="text-xl text-muted-foreground">
                    You scored {score} out of {questions.length}
                  </p>
                </div>

                <div className="space-y-4">
                  {questions.map((question, index) => (
                    <Card key={question.id} className="text-left">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          {selectedAnswers[index] === question.correctAnswer ? (
                            <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                          ) : (
                            <XCircle className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                          )}
                          <div className="flex-1">
                            <h4 className="font-semibold mb-2">{question.question}</h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              Your answer: {question.options[selectedAnswers[index]]}
                            </p>
                            {selectedAnswers[index] !== question.correctAnswer && (
                              <p className="text-sm text-green-600 mb-2">
                                Correct answer: {question.options[question.correctAnswer]}
                              </p>
                            )}
                            <p className="text-sm text-gray-600">{question.explanation}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="flex gap-4 justify-center">
                  <Button variant="outline" onClick={() => navigate("/")}>
                    Back to Home
                  </Button>
                  <Button onClick={() => navigate("/results")}>
                    View Detailed Results
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Button 
            variant="outline" 
            onClick={() => navigate("/simulate")}
            className="mb-4"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Simulation
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Knowledge Quiz</h1>
              <p className="text-muted-foreground">Test your understanding of rootkit detection</p>
            </div>
            <Badge variant="outline" className="text-lg px-4 py-2">
              {currentQuestion + 1} / {questions.length}
            </Badge>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                {questions[currentQuestion].question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {questions[currentQuestion].options.map((option, index) => (
                <Card
                  key={index}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    selectedAnswers[currentQuestion] === index
                      ? "border-primary bg-primary/5"
                      : "hover:bg-secondary/50"
                  }`}
                  onClick={() => handleAnswerSelect(index)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded-full border-2 ${
                          selectedAnswers[currentQuestion] === index
                            ? "border-primary bg-primary"
                            : "border-gray-300"
                        }`}
                      />
                      <span className="text-lg">{option}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                >
                  Previous
                </Button>
                
                <Button
                  onClick={handleNext}
                  disabled={selectedAnswers[currentQuestion] === undefined}
                >
                  {currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Quiz;