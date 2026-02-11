import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface TerminalSimulationProps {
  type: 'rkhunter' | 'gmer';
  isRunning: boolean;
  onComplete: () => void;
}

const TerminalSimulation = ({ type, isRunning, onComplete }: TerminalSimulationProps) => {
  const [output, setOutput] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);

  const rkhunterOutput = [
    "root@security-lab:~# rkhunter --check",
    "",
    "[ Rootkit Hunter version 1.4.6 ]",
    "",
    "Checking system commands...",
    "  Performing 'strings' command checks",
    "    Checking 'strings' command                               [ OK ]",
    "  Performing 'shared libraries' checks",
    "    Checking for preloading variables                        [ None found ]",
    "  Performing file properties checks",
    "    Checking for prerequisites                               [ OK ]",
    "    /bin/bash                                                [ OK ]",
    "    /bin/cat                                                 [ OK ]",
    "    /bin/chmod                                               [ OK ]",
    "",
    "Checking for rootkits...",
    "  Performing check of known rootkit files and directories",
    "    55808 Trojan - Variant A                                [ Not found ]",
    "    ADM Worm                                                 [ Not found ]",
    "    AjaKit Rootkit                                           [ Not found ]",
    "    Anonoying Rootkit                                        [ Not found ]",
    "    Apache Worm                                              [ Not found ]",
    "",
    "Checking the network...",
    "  Performing checks on the network ports",
    "    Checking for ports 21,23,25,53,80,110,143,443,993,995   [ OK ]",
    "",
    "System checks summary",
    "=====================",
    "File properties checks...",
    "    Files checked: 137",
    "    Suspect files: 0",
    "",
    "Rootkit checks...",
    "    Rootkits checked : 383",
    "    Possible rootkits: 0",
    "",
    "Applications checks...",
    "    All checks skipped",
    "",
    "The system appears to be clean.",
    "",
    "root@security-lab:~# "
  ];

  const gmerOutput = [
    "C:\\Users\\Student> gmer.exe",
    "",
    "GMER 2.2.19882 - http://www.gmer.net",
    "Rootkit scan 2024-01-15 14:30:22",
    "Windows 10 [Version 10.0.19045] Service Pack 0 [6.1.7601] - x64",
    "Running: gmer.exe",
    "",
    "---- System - GMER 2.2 ----",
    "",
    "SSDT      \\SystemRoot\\system32\\ntoskrnl.exe (NT Kernel & System/Microsoft Corporation)",
    "SSDT      \\SystemRoot\\system32\\ntoskrnl.exe (NT Kernel & System/Microsoft Corporation)",
    "",
    "---- Kernel code sections - GMER 2.2 ----",
    "",
    ".text     ntoskrnl.exe!ZwRollbackEnlistment + 140D                   82A15A09 1 Byte  [06]",
    ".text     ntoskrnl.exe!KiDispatchInterrupt + 5A2                     82A4F212 19 Bytes [E0, 0F, BA, F0, 07, 73, 09, ...]",
    "",
    "---- User code sections - GMER 2.2 ----",
    "",
    ".text     C:\\Windows\\system32\\wininit.exe[652] ntdll.dll!NtdllDefWindowProc_A   771562D1 2 Bytes  [FF, 25]",
    ".text     C:\\Windows\\system32\\services.exe[696] ntdll.dll!NtdllDefWindowProc_A  771562D1 2 Bytes  [FF, 25]",
    "",
    "---- Registry - GMER 2.2 ----",
    "",
    "Reg       HKLM\\SYSTEM\\CurrentControlSet\\Services\\sptd\\Cfg\\14919EA49A8F3B4AA3CF1058D9A64CEC",
    "Reg       HKLM\\SYSTEM\\CurrentControlSet\\Services\\sptd\\Cfg\\14919EA49A8F3B4AA3CF1058D9A64CEC@p0  C:\\Program Files (x86)\\DAEMON Tools Lite\\",
    "",
    "---- Files - GMER 2.2 ----",
    "",
    "File      C:\\Windows\\System32\\config\\systemprofile\\AppData\\Local\\Microsoft\\Windows\\Temporary Internet Files\\Content.IE5\\index.dat",
    "",
    "---- EOF - GMER 2.2 ----",
    "",
    "Scan completed. No rootkits detected.",
    "",
    "C:\\Users\\Student> "
  ];

  const outputLines = type === 'rkhunter' ? rkhunterOutput : gmerOutput;

  useEffect(() => {
    if (isRunning && currentLine < outputLines.length) {
      const timer = setTimeout(() => {
        setOutput(prev => [...prev, outputLines[currentLine]]);
        setCurrentLine(prev => prev + 1);
      }, 150);

      return () => clearTimeout(timer);
    } else if (currentLine >= outputLines.length) {
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  }, [isRunning, currentLine, outputLines, onComplete]);

  useEffect(() => {
    if (isRunning) {
      setOutput([]);
      setCurrentLine(0);
    }
  }, [isRunning, type]);

  return (
    <Card className="w-full shadow-elegant">
      <CardContent className="p-0">
        <div className="terminal-window rounded-xl overflow-hidden">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-6 py-4 flex items-center gap-3 border-b border-gray-600">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500 shadow-sm"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-sm"></div>
              <div className="w-3 h-3 rounded-full bg-green-500 shadow-sm"></div>
            </div>
            <span className="ml-4 text-gray-300 font-medium font-mono text-sm">
              {type === 'rkhunter' ? '🛡️ Terminal - rkhunter scan' : '🔍 Command Prompt - GMER scan'}
            </span>
            <div className="ml-auto flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-400 font-mono">SCANNING</span>
            </div>
          </div>
          <div className="p-6 h-96 overflow-y-auto custom-scrollbar bg-gradient-to-b from-gray-900 to-black">
            {output.map((line, index) => (
              <div 
                key={index} 
                className={`animate-fade-in font-mono text-sm leading-relaxed mb-1 ${
                  line.includes('OK') ? 'text-green-400 font-medium' : 
                  line.includes('Not found') ? 'text-blue-400' : 
                  line.includes('clean') || line.includes('completed') ? 'text-green-300 font-semibold' :
                  line.includes('Checking') || line.includes('Performing') ? 'text-cyan-400' :
                  line.includes('====') || line.includes('----') ? 'text-purple-400' :
                  'text-gray-100'
                }`}
                style={{ animationDelay: `${index * 0.03}s` }}
              >
                {line || '\u00A0'}
              </div>
            ))}
            {isRunning && currentLine < outputLines.length && (
              <div className="inline-flex items-center">
                <div className="w-2 h-4 bg-green-400 animate-pulse ml-1 rounded-sm"></div>
                <span className="ml-2 text-xs text-gray-500 font-mono animate-pulse">Processing...</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TerminalSimulation;