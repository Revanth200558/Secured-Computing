import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, AlertTriangle, Zap, Target } from "lucide-react";

export const Introduction = () => {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-4 mb-8">
        <div className="flex justify-center">
          <Shield className="h-16 w-16 text-cyber-green animate-pulse-glow" />
        </div>
        <h1 className="text-4xl font-bold gradient-cyber bg-clip-text text-transparent">
          Defeating Malware: Building Trojans
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A comprehensive virtual laboratory for understanding Trojan horse malware 
          in a safe, controlled educational environment.
        </p>
        <div className="flex justify-center gap-2">
          <Badge variant="outline" className="border-cyber-green text-cyber-green">
            Educational
          </Badge>
          <Badge variant="outline" className="border-cyber-blue text-cyber-blue">
            Virtual Lab
          </Badge>
          <Badge variant="outline" className="border-warning text-warning">
            Safe Environment
          </Badge>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="gradient-card border-cyber-blue/20">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Target className="h-6 w-6 text-cyber-blue" />
              <CardTitle className="text-cyber-blue">What You'll Learn</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-cyber-green mt-2"></div>
                <span>Understanding Trojan horse malware mechanisms</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-cyber-green mt-2"></div>
                <span>Safe virtual machine setup and configuration</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-cyber-green mt-2"></div>
                <span>Batch scripting for security analysis</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-cyber-green mt-2"></div>
                <span>Malware behavior observation techniques</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-cyber-green mt-2"></div>
                <span>System cleanup and restoration procedures</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="gradient-card border-warning/20">
          <CardHeader>
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-6 w-6 text-warning" />
              <CardTitle className="text-warning">Safety First</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-warning mt-2"></div>
                <span>Never run on production systems</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-warning mt-2"></div>
                <span>Always use isolated virtual machines</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-warning mt-2"></div>
                <span>Create snapshots before experimentation</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-warning mt-2"></div>
                <span>Educational purposes only</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-warning mt-2"></div>
                <span>Follow responsible disclosure practices</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="gradient-card border-cyber-green/20">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Zap className="h-6 w-6 text-cyber-green" />
            <CardTitle className="text-cyber-green">Lab Features</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-lg bg-muted/20">
              <div className="text-2xl mb-2">🎭</div>
              <h4 className="font-semibold mb-2">Interactive Animations</h4>
              <p className="text-sm text-muted-foreground">
                Visual simulations of malware behavior
              </p>
            </div>
            <div className="text-center p-4 rounded-lg bg-muted/20">
              <div className="text-2xl mb-2">💻</div>
              <h4 className="font-semibold mb-2">Code Analysis</h4>
              <p className="text-sm text-muted-foreground">
                Syntax-highlighted code viewer with explanations
              </p>
            </div>
            <div className="text-center p-4 rounded-lg bg-muted/20">
              <div className="text-2xl mb-2">🧠</div>
              <h4 className="font-semibold mb-2">Knowledge Quiz</h4>
              <p className="text-sm text-muted-foreground">
                Test your understanding with interactive questions
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-destructive mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-destructive mb-2">
              Important Disclaimer
            </h3>
            <p className="text-muted-foreground">
              This laboratory is designed exclusively for educational purposes in cybersecurity learning. 
              The techniques demonstrated should only be used in controlled environments for defensive 
              security research and education. Misuse of this knowledge for malicious purposes is 
              strictly prohibited and may violate laws and regulations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};