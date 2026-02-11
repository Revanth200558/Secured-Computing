import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/Navbar";
import Index from "./pages/Index";
import Introduction from "./pages/Introduction";
import DatabaseThreats from "./pages/DatabaseThreats";
import AccessControl from "./pages/AccessControl";
import Authentication from "./pages/Authentication";
import AuditLogging from "./pages/AuditLogging";
import Quiz from "./pages/Quiz";
import Summary from "./pages/Summary";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const handleStepComplete = (step: number) => {
    setCompletedSteps(prev => new Set([...prev, step]));
    if (step === currentStep) {
      setCurrentStep(prev => Math.min(prev + 1, 6));
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="db-security-app-theme">
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <div className="min-h-screen bg-background">
              <Navbar 
                currentStep={currentStep} 
                completedSteps={completedSteps}
                quizScore={quizScore}
              />
              <Routes>
                <Route path="/" element={<Index onStepComplete={handleStepComplete} />} />
                <Route path="/introduction" element={<Introduction onStepComplete={() => handleStepComplete(0)} />} />
                <Route path="/threats" element={<DatabaseThreats onStepComplete={() => handleStepComplete(1)} />} />
                <Route path="/access-control" element={<AccessControl onStepComplete={() => handleStepComplete(2)} />} />
                <Route path="/authentication" element={<Authentication onStepComplete={() => handleStepComplete(3)} />} />
                <Route path="/audit-logging" element={<AuditLogging onStepComplete={() => handleStepComplete(4)} />} />
                <Route path="/quiz" element={<Quiz onQuizComplete={setQuizScore} onStepComplete={() => handleStepComplete(5)} />} />
                <Route path="/summary" element={<Summary quizScore={quizScore} />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;