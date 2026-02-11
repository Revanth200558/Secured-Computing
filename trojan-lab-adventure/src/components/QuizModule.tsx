import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, HelpCircle, RotateCcw, Trophy } from "lucide-react";
import { toast } from "sonner";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "What is a Trojan horse in cybersecurity?",
    options: [
      "A type of firewall",
      "Malware disguised as legitimate software",
      "A network protocol",
      "An antivirus program"
    ],
    correct: 1,
    explanation: "A Trojan horse is malicious software that appears to be legitimate but contains hidden malicious code."
  },
  {
    id: 2,
    question: "Why should you use a virtual machine when analyzing malware?",
    options: [
      "It's faster than real hardware",
      "It provides isolation from the host system",
      "It's required by law",
      "It makes malware run better"
    ],
    correct: 1,
    explanation: "Virtual machines provide isolation, protecting your host system from potential damage during malware analysis."
  },
  {
    id: 3,
    question: "What file extension is commonly used for Windows batch files?",
    options: [
      ".exe",
      ".txt",
      ".bat",
      ".doc"
    ],
    correct: 2,
    explanation: "Batch files in Windows typically use the .bat extension and contain commands that can be executed by the command prompt."
  },
  {
    id: 4,
    question: "What should you do BEFORE running suspicious code?",
    options: [
      "Run it immediately",
      "Email it to friends",
      "Create a VM snapshot",
      "Install it on your main computer"
    ],
    correct: 2,
    explanation: "Creating a VM snapshot allows you to restore the system to a clean state after analysis, ensuring no persistent damage."
  },
  {
    id: 5,
    question: "Which of the following is NOT a typical Trojan behavior?",
    options: [
      "Opening backdoors",
      "Stealing personal information",
      "Improving system performance",
      "Installing additional malware"
    ],
    correct: 2,
    explanation: "Trojans are malicious and do not improve system performance. They typically steal data, create backdoors, or install more malware."
  },
  {
    id: 6,
    question: "What does the 'echo off' command do in a batch file?",
    options: [
      "Disables sound",
      "Prevents commands from being displayed",
      "Turns off the computer",
      "Deletes files"
    ],
    correct: 1,
    explanation: "'@echo off' prevents the commands in the batch file from being displayed in the command prompt, making the script cleaner."
  },
  {
    id: 7,
    question: "Why is it important to study malware in a controlled environment?",
    options: [
      "To make it more dangerous",
      "To understand threats and develop defenses",
      "To spread it further",
      "To make money"
    ],
    correct: 1,
    explanation: "Studying malware helps cybersecurity professionals understand threats and develop better defenses to protect systems."
  },
  {
    id: 8,
    question: "What should you do after completing malware analysis?",
    options: [
      "Share the malware with others",
      "Restore the VM to a clean snapshot",
      "Keep the infected VM running",
      "Install the malware on more systems"
    ],
    correct: 1,
    explanation: "After analysis, you should restore the VM to a clean snapshot to remove any traces of the malware and start fresh."
  }
];

export const QuizModule = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [submitted, setSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (questionIndex: number, answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = answerIndex;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const submitQuiz = () => {
    if (answers.includes(-1)) {
      toast.error("Please answer all questions before submitting.");
      return;
    }
    setSubmitted(true);
    setShowResults(true);
    const score = answers.reduce((acc, answer, index) => {
      return acc + (answer === questions[index].correct ? 1 : 0);
    }, 0);
    toast.success(`Quiz completed! Score: ${score}/${questions.length}`);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers(new Array(questions.length).fill(-1));
    setSubmitted(false);
    setShowResults(false);
  };

  const score = answers.reduce((acc, answer, index) => {
    return acc + (answer === questions[index].correct ? 1 : 0);
  }, 0);

  const percentage = Math.round((score / questions.length) * 100);

  if (showResults) {
    return (
      <Card className="gradient-card border-cyber-green/20">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Trophy className="h-6 w-6 text-cyber-green" />
            <CardTitle className="text-cyber-green">Quiz Results</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <div className="text-4xl font-bold text-cyber-green">
                {score}/{questions.length}
              </div>
              <div className="text-xl">
                Score: {percentage}%
              </div>
              <Badge 
                variant={percentage >= 70 ? "default" : "destructive"}
                className="text-lg p-2"
              >
                {percentage >= 70 ? "Passed!" : "Review Needed"}
              </Badge>
            </div>

            <div className="space-y-4">
              {questions.map((question, index) => {
                const userAnswer = answers[index];
                const isCorrect = userAnswer === question.correct;
                
                return (
                  <div key={question.id} className="border rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-3">
                      {isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-cyber-green mt-1" />
                      ) : (
                        <XCircle className="h-5 w-5 text-destructive mt-1" />
                      )}
                      <div className="flex-1">
                        <h4 className="font-medium mb-2">{question.question}</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          Your answer: {question.options[userAnswer]}
                        </p>
                        {!isCorrect && (
                          <p className="text-sm text-cyber-green mb-2">
                            Correct answer: {question.options[question.correct]}
                          </p>
                        )}
                        <p className="text-sm text-muted-foreground">
                          {question.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <Button variant="cyber" onClick={resetQuiz} className="w-full">
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const question = questions[currentQuestion];

  return (
    <Card className="gradient-card border-cyber-blue/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <HelpCircle className="h-6 w-6 text-cyber-blue" />
            <CardTitle className="text-cyber-blue">Knowledge Quiz</CardTitle>
          </div>
          <Badge variant="outline">
            {currentQuestion + 1} / {questions.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <Progress 
            value={((currentQuestion + 1) / questions.length) * 100} 
            className="h-2"
          />

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">
              {question.question}
            </h3>

            <RadioGroup
              value={answers[currentQuestion]?.toString()}
              onValueChange={(value) => handleAnswer(currentQuestion, parseInt(value))}
            >
              {question.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem 
                    value={index.toString()} 
                    id={`option-${index}`}
                    disabled={submitted}
                  />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="flex-1 cursor-pointer"
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="flex justify-between">
            <Button 
              variant="outline" 
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
            
            {currentQuestion === questions.length - 1 ? (
              <Button variant="cyber" onClick={submitQuiz}>
                Submit Quiz
              </Button>
            ) : (
              <Button variant="cyber" onClick={nextQuestion}>
                Next
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};