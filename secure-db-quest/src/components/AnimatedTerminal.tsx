import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Square, CheckCircle, XCircle } from 'lucide-react';

interface AnimatedTerminalProps {
  code: string;
  title: string;
  result?: string;
  onComplete?: () => void;
  autoStart?: boolean;
}

const AnimatedTerminal = ({ code, title, result, onComplete, autoStart = false }: AnimatedTerminalProps) => {
  const [isRunning, setIsRunning] = useState(false);
  const [displayedCode, setDisplayedCode] = useState('');
  const [displayedResult, setDisplayedResult] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [status, setStatus] = useState<'idle' | 'running' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (autoStart) {
      handleRun();
    }
  }, [autoStart]);

  useEffect(() => {
    if (isRunning && currentIndex < code.length) {
      const timer = setTimeout(() => {
        setDisplayedCode(code.substring(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 50);
      return () => clearTimeout(timer);
    } else if (isRunning && currentIndex >= code.length) {
      setTimeout(() => {
        setShowResult(true);
        if (result) {
          typeResult();
        } else {
          setStatus('success');
          setIsRunning(false);
          onComplete?.();
        }
      }, 500);
    }
  }, [isRunning, currentIndex, code]);

  const typeResult = () => {
    if (!result) return;
    
    let resultIndex = 0;
    const resultTimer = setInterval(() => {
      if (resultIndex < result.length) {
        setDisplayedResult(result.substring(0, resultIndex + 1));
        resultIndex++;
      } else {
        clearInterval(resultTimer);
        setStatus('success');
        setIsRunning(false);
        onComplete?.();
      }
    }, 30);
  };

  const handleRun = () => {
    setIsRunning(true);
    setStatus('running');
    setDisplayedCode('');
    setDisplayedResult('');
    setCurrentIndex(0);
    setShowResult(false);
  };

  const handleStop = () => {
    setIsRunning(false);
    setStatus('idle');
    setDisplayedCode('');
    setDisplayedResult('');
    setCurrentIndex(0);
    setShowResult(false);
  };

  return (
    <div className="bg-lab-terminal rounded-lg p-4 font-mono text-sm animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-3 h-3 bg-destructive rounded-full"></div>
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <div className="w-3 h-3 bg-success rounded-full"></div>
          </div>
          <span className="text-muted-foreground text-xs ml-2">{title}</span>
        </div>
        <div className="flex items-center space-x-2">
          {status === 'running' && (
            <div className="flex items-center space-x-1 text-lab-pending">
              <div className="w-2 h-2 bg-lab-pending rounded-full animate-pulse"></div>
              <span className="text-xs">Running...</span>
            </div>
          )}
          {status === 'success' && (
            <div className="flex items-center space-x-1 text-success">
              <CheckCircle className="w-4 h-4" />
              <span className="text-xs">Success</span>
            </div>
          )}
          {status === 'error' && (
            <div className="flex items-center space-x-1 text-destructive">
              <XCircle className="w-4 h-4" />
              <span className="text-xs">Error</span>
            </div>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={isRunning ? handleStop : handleRun}
            className="h-6 text-xs"
          >
            {isRunning ? (
              <>
                <Square className="w-3 h-3 mr-1" />
                Stop
              </>
            ) : (
              <>
                <Play className="w-3 h-3 mr-1" />
                Run
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="bg-black/20 rounded p-3 min-h-[100px]">
        <div className="text-lab-terminal-text">
          <span className="text-success">SQL&gt; </span>
          <span className="relative">
            {displayedCode}
            {isRunning && currentIndex < code.length && (
              <span className="border-r-2 border-lab-terminal-text animate-blink ml-1"></span>
            )}
          </span>
        </div>
        
        {showResult && result && (
          <div className="mt-2 text-muted-foreground border-t border-border/20 pt-2">
            {displayedResult}
            {isRunning && (
              <span className="border-r-2 border-lab-terminal-text animate-blink ml-1"></span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnimatedTerminal;