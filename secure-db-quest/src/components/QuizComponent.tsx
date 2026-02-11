import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  category: string;
}

interface QuizComponentProps {
  questions: Question[];
  title: string;
  onComplete?: (score: number) => void;
}

const QuizComponent = ({ questions, title, onComplete }: QuizComponentProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
      const score = calculateScore();
      onComplete?.(score);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    selectedAnswers.forEach((answer, index) => {
      if (answer === questions[index].correct) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults(false);
    setQuizStarted(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return { text: 'Excellent!', variant: 'default' as const };
    if (score >= 80) return { text: 'Great!', variant: 'default' as const };
    if (score >= 70) return { text: 'Good', variant: 'secondary' as const };
    if (score >= 60) return { text: 'Fair', variant: 'secondary' as const };
    return { text: 'Keep Learning', variant: 'destructive' as const };
  };

  if (!quizStarted) {
    return (
      <Card className="max-w-2xl mx-auto animate-fade-in">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mb-4 animate-pulse-glow">
            <Trophy className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription>
            Test your understanding with {questions.length} questions about database security concepts.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button 
            onClick={() => setQuizStarted(true)}
            className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
            size="lg"
          >
            Start Quiz
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (showResults) {
    const score = calculateScore();
    const scoreBadge = getScoreBadge(score);
    
    return (
      <Card className="max-w-4xl mx-auto animate-fade-in">
        <CardHeader className="text-center">
          <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-4 ${
            score >= 80 ? 'bg-success text-success-foreground animate-pulse-glow' : 
            score >= 60 ? 'bg-warning text-warning-foreground' : 'bg-destructive text-destructive-foreground'
          }`}>
            <Trophy className="h-10 w-10" />
          </div>
          <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
          <div className="flex items-center justify-center space-x-2 mt-2">
            <span className={`text-4xl font-bold ${getScoreColor(score)}`}>{score}%</span>
            <Badge variant={scoreBadge.variant}>{scoreBadge.text}</Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="grid gap-4">
            {questions.map((question, index) => {
              const userAnswer = selectedAnswers[index];
              const isCorrect = userAnswer === question.correct;
              
              return (
                <Card key={question.id} className={`border-2 ${isCorrect ? 'border-success bg-success/5' : 'border-destructive bg-destructive/5'}`}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start space-x-2">
                      {isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-success mt-1" />
                      ) : (
                        <XCircle className="h-5 w-5 text-destructive mt-1" />
                      )}
                      <div className="flex-1">
                        <CardTitle className="text-base">{question.question}</CardTitle>
                        <Badge variant="outline" className="mt-1">{question.category}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-2">
                      <div className="text-sm">
                        <span className="font-medium text-success">Correct: </span>
                        {question.options[question.correct]}
                      </div>
                      {!isCorrect && (
                        <div className="text-sm">
                          <span className="font-medium text-destructive">Your answer: </span>
                          {question.options[userAnswer]}
                        </div>
                      )}
                      <div className="text-sm text-muted-foreground bg-muted p-2 rounded">
                        <span className="font-medium">Explanation: </span>
                        {question.explanation}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <div className="flex justify-center pt-4">
            <Button onClick={resetQuiz} variant="outline">
              <RotateCcw className="h-4 w-4 mr-2" />
              Retake Quiz
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <Card className="max-w-2xl mx-auto animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Badge variant="outline">{question.category}</Badge>
          <span className="text-sm text-muted-foreground">
            Question {currentQuestion + 1} of {questions.length}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2 mt-2">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <CardTitle className="text-xl mt-4">{question.question}</CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {question.options.map((option, index) => (
            <Button
              key={index}
              variant={selectedAnswers[currentQuestion] === index ? "default" : "outline"}
              className={`w-full text-left justify-start h-auto p-4 ${
                selectedAnswers[currentQuestion] === index 
                  ? "bg-gradient-to-r from-primary to-accent text-white" 
                  : "hover:bg-secondary"
              }`}
              onClick={() => handleAnswer(index)}
            >
              <span className="font-medium mr-2">{String.fromCharCode(65 + index)}.</span>
              {option}
            </Button>
          ))}
        </div>
        
        <div className="flex justify-between items-center pt-4">
          <div className="text-sm text-muted-foreground">
            Select an answer to continue
          </div>
          <Button
            onClick={nextQuestion}
            disabled={selectedAnswers[currentQuestion] === undefined}
            className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
          >
            {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuizComponent;