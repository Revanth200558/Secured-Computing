import { useState, useEffect } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy, Play, AlertTriangle, Shield } from "lucide-react";
import { toast } from "sonner";

const trojanCode = `@echo off
title Trojan Simulation - Educational Demo
color 0A

echo ========================================
echo    TROJAN SIMULATION - EDUCATIONAL
echo ========================================
echo.
echo [!] WARNING: Educational demonstration only
echo [!] Running in safe virtual environment
echo.

:main
echo [%time%] Trojan simulation started...
echo [%time%] Opening multiple applications (simulated)

REM Simulate opening multiple applications
echo [%time%] Starting Calculator...
start calc.exe

echo [%time%] Starting Notepad...
start notepad.exe

echo [%time%] Starting Paint...
start mspaint.exe

echo [%time%] Starting System Information...
start msinfo32.exe

echo [%time%] Opening File Explorer...
start explorer.exe

REM Simulate system information gathering (harmless)
echo [%time%] Gathering system information...
systeminfo > "%temp%\\system_info.txt"
echo [%time%] System info saved to temp folder

REM Display fake "payload" message
echo.
echo ========================================
echo    TROJAN PAYLOAD SIMULATION
echo ========================================
echo [!] This would be where malicious code runs
echo [!] In a real scenario, this could:
echo     - Steal personal information
echo     - Install backdoors
echo     - Download additional malware
echo     - Encrypt files (ransomware)
echo.
echo [!] REMEMBER: This is educational only!
echo ========================================

echo.
echo [%time%] Simulation complete. Press any key to exit...
pause > nul
exit`;

export const CodeViewer = () => {
  const [isTyping, setIsTyping] = useState(false);
  const [displayedCode, setDisplayedCode] = useState("");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(trojanCode);
    toast.success("Code copied to clipboard!");
  };

  const animateCode = () => {
    setIsTyping(true);
    setDisplayedCode("");
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < trojanCode.length) {
        setDisplayedCode(trojanCode.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 20);
  };

  useEffect(() => {
    setDisplayedCode(trojanCode);
  }, []);

  return (
    <div className="space-y-6">
      <Card className="gradient-card border-cyber-blue/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-cyber-green" />
              <CardTitle className="text-cyber-green">Trojan.bat - Educational Code</CardTitle>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="border-warning text-warning">
                <AlertTriangle className="h-3 w-3 mr-1" />
                Educational Only
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Button variant="cyber" onClick={copyToClipboard}>
                <Copy className="h-4 w-4" />
                Copy Code
              </Button>
              <Button variant="matrix" onClick={animateCode}>
                <Play className="h-4 w-4" />
                Animate Typing
              </Button>
            </div>
            
            <div className="relative">
              <SyntaxHighlighter
                language="batch"
                style={vscDarkPlus}
                className="rounded-lg border border-border"
                customStyle={{
                  background: 'hsl(var(--muted))',
                  fontSize: '14px',
                  lineHeight: '1.5',
                }}
              >
                {displayedCode}
              </SyntaxHighlighter>
              {isTyping && (
                <div className="absolute bottom-4 right-4 animate-pulse">
                  <div className="bg-cyber-green h-3 w-1 rounded"></div>
                </div>
              )}
            </div>
            
            <div className="bg-muted/50 p-4 rounded-lg border border-warning/20">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                <div>
                  <h4 className="font-semibold text-warning mb-2">Safety Notice</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• This code is for educational purposes only</li>
                    <li>• Always run in a virtual machine environment</li>
                    <li>• Never execute on production systems</li>
                    <li>• Use proper isolation and snapshots</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};