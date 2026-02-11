import { useState } from "react";
import { Brain, CheckCircle, XCircle, RotateCcw, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import GlowCard from "@/components/UI/GlowCard";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      question: "What is the primary characteristic that distinguishes a Trojan horse from other types of malware?",
      options: [
        "It can self-replicate across networks",
        "It disguises itself as legitimate software",
        "It automatically spreads through email",
        "It only targets specific operating systems"
      ],
      correct: 1,
      explanation: "Trojans disguise themselves as legitimate software to trick users into installing them, unlike viruses that self-replicate or worms that spread automatically."
    },
    {
      id: 2,
      question: "Which of the following is NOT a common distribution method for Trojan malware?",
      options: [
        "Email attachments",
        "Fake software downloads",
        "Automatic network propagation",
        "Social media links"
      ],
      correct: 2,
      explanation: "Trojans rely on social engineering and user interaction for installation, unlike worms that can automatically propagate across networks."
    },
    {
      id: 3,
      question: "What should be your first action if you suspect your system is infected with a Trojan?",
      options: [
        "Restart the computer",
        "Delete all recent downloads",
        "Disconnect from the internet",
        "Install additional security software"
      ],
      correct: 2,
      explanation: "Disconnecting from the internet prevents the Trojan from communicating with command and control servers or exfiltrating data."
    },
    {
      id: 4,
      question: "In our lab simulation, what was the primary observable effect of executing the Trojan.bat file?",
      options: [
        "System files were encrypted",
        "Multiple applications opened repeatedly",
        "Network connections were blocked",
        "User accounts were deleted"
      ],
      correct: 1,
      explanation: "Our simulation opened multiple applications (Notepad, Calculator, Paint) repeatedly to demonstrate resource consumption without causing actual harm."
    },
    {
      id: 5,
      question: "Why is it important to use virtual machines when studying malware?",
      options: [
        "Virtual machines run malware faster",
        "Malware cannot detect virtual environments",
        "It provides isolation from the host system",
        "Virtual machines are immune to malware"
      ],
      correct: 2,
      explanation: "Virtual machines provide an isolated environment that protects the host system from potential damage during malware analysis and testing."
    },
    {
      id: 6,
      question: "Which Windows tool is most effective for identifying and terminating malicious processes?",
      options: [
        "Control Panel",
        "Task Manager",
        "Windows Explorer",
        "System Information"
      ],
      correct: 1,
      explanation: "Task Manager provides real-time process monitoring and allows users to identify suspicious processes and terminate them effectively."
    },
    {
      id: 7,
      question: "What is the primary purpose of creating snapshots in virtual machine environments?",
      options: [
        "To improve VM performance",
        "To save storage space",
        "To enable quick restoration to clean states",
        "To share VMs with others"
      ],
      correct: 2,
      explanation: "Snapshots allow quick restoration to a clean, pre-infection state, making them essential for safe malware analysis and recovery."
    },
    {
      id: 8,
      question: "Which of the following is a real-world example of banking Trojan malware?",
      options: [
        "Zeus",
        "WannaCry",
        "Stuxnet",
        "Conficker"
      ],
      correct: 0,
      explanation: "Zeus is a well-known banking Trojan that steals financial credentials. WannaCry is ransomware, Stuxnet targets industrial systems, and Conficker is a worm."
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
      setQuizComplete(true);
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    selectedAnswers.forEach((answer, index) => {
      if (answer === questions[index].correct) {
        correct++;
      }
    });
    return correct;
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults(false);
    setQuizComplete(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const score = calculateScore();
  const scorePercentage = (score / questions.length) * 100;

  if (showResults) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <Brain className="h-16 w-16 text-primary mx-auto mb-4 animate-glow" />
              <h1 className="text-4xl font-bold mb-4 text-foreground">Quiz Results</h1>
            </div>

            {/* Score Display */}
            <GlowCard 
              glowColor={scorePercentage >= 70 ? "success" : scorePercentage >= 50 ? "warning" : "danger"}
              className="p-8 text-center mb-8"
            >
              <div className="text-6xl font-bold mb-4">
                {score}/{questions.length}
              </div>
              <div className="text-2xl mb-2">
                {scorePercentage >= 70 ? "Excellent!" : scorePercentage >= 50 ? "Good Job!" : "Keep Learning!"}
              </div>
              <p className="text-muted-foreground">
                You scored {scorePercentage.toFixed(0)}% on the cybersecurity quiz
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                <Button onClick={resetQuiz} className="gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Try Again
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => window.location.href = "/theory"}
                  className="gap-2"
                >
                  <BookOpen className="h-4 w-4" />
                  Review Theory
                </Button>
              </div>
            </GlowCard>

            {/* Detailed Results */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-center text-foreground mb-6">
                Detailed Review
              </h3>
              
              {questions.map((question, index) => {
                const userAnswer = selectedAnswers[index];
                const isCorrect = userAnswer === question.correct;
                
                return (
                  <GlowCard 
                    key={question.id}
                    glowColor={isCorrect ? "success" : "danger"}
                    className="p-6"
                  >
                    <div className="flex items-start gap-4">
                      {isCorrect ? (
                        <CheckCircle className="h-6 w-6 text-success flex-shrink-0 mt-1" />
                      ) : (
                        <XCircle className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
                      )}
                      
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-3">
                          Question {index + 1}: {question.question}
                        </h4>
                        
                        <div className="space-y-2 mb-4">
                          {question.options.map((option, optionIndex) => (
                            <div
                              key={optionIndex}
                              className={`p-2 rounded border ${
                                optionIndex === question.correct
                                  ? 'border-success bg-success/10 text-success'
                                  : optionIndex === userAnswer && !isCorrect
                                  ? 'border-destructive bg-destructive/10 text-destructive'
                                  : 'border-border bg-background/50'
                              }`}
                            >
                              {option}
                            </div>
                          ))}
                        </div>
                        
                        <div className="bg-muted/30 p-3 rounded-lg">
                          <strong className="text-foreground">Explanation: </strong>
                          <span className="text-muted-foreground">{question.explanation}</span>
                        </div>
                      </div>
                    </div>
                  </GlowCard>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Brain className="h-12 w-12 text-primary mx-auto mb-4 animate-glow" />
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
              Cybersecurity Knowledge Quiz
            </h1>
            <p className="text-lg text-muted-foreground">
              Test your understanding of Trojan malware and cybersecurity concepts
            </p>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Progress</span>
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question */}
          <GlowCard glowColor="primary" className="mb-8">
            <CardHeader>
              <CardTitle className="text-xl">
                Question {currentQuestion + 1}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <h3 className="text-lg font-medium mb-6 text-foreground">
                {currentQ.question}
              </h3>
              
              <div className="space-y-3">
                {currentQ.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full text-left p-4 rounded-lg border transition-all duration-300 ${
                      selectedAnswers[currentQuestion] === index
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-background/50 hover:bg-muted/50 hover:border-primary/50'
                    }`}
                  >
                    <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
                  </button>
                ))}
              </div>
            </CardContent>
          </GlowCard>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              variant="outline"
            >
              Previous
            </Button>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                {selectedAnswers.filter(a => a !== null && a !== undefined).length} of {questions.length} answered
              </p>
            </div>

            <Button
              onClick={handleNext}
              disabled={selectedAnswers[currentQuestion] === null || selectedAnswers[currentQuestion] === undefined}
              className="bg-gradient-to-r from-primary to-success"
            >
              {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;