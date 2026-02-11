import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Eye, 
  Activity, 
  FileText, 
  Network, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Info
} from "lucide-react";

export const Output = () => {
  const expectedBehaviors = [
    {
      category: "Process Creation",
      icon: Activity,
      items: [
        { name: "calc.exe", description: "Windows Calculator application", risk: "low" },
        { name: "notepad.exe", description: "Text editor application", risk: "low" },
        { name: "mspaint.exe", description: "Microsoft Paint application", risk: "low" },
        { name: "msinfo32.exe", description: "System Information utility", risk: "medium" },
        { name: "explorer.exe", description: "Windows Explorer (File Manager)", risk: "medium" }
      ]
    },
    {
      category: "File Operations",
      icon: FileText,
      items: [
        { name: "system_info.txt", description: "System information dump in temp folder", risk: "medium" },
        { name: "Trojan.bat", description: "The original batch file", risk: "high" },
        { name: "Temp folder access", description: "Reading/writing to temporary directory", risk: "low" }
      ]
    },
    {
      category: "System Commands",
      icon: Info,
      items: [
        { name: "systeminfo", description: "Gathering detailed system information", risk: "medium" },
        { name: "start commands", description: "Launching multiple applications", risk: "low" },
        { name: "echo commands", description: "Displaying status messages", risk: "low" }
      ]
    }
  ];

  const analysisResults = [
    {
      metric: "Applications Opened",
      value: "5",
      status: "expected",
      description: "Calculator, Notepad, Paint, System Info, Explorer"
    },
    {
      metric: "Files Created",
      value: "1",
      status: "warning",
      description: "system_info.txt in temporary directory"
    },
    {
      metric: "Network Connections",
      value: "0",
      status: "safe",
      description: "No external network connections established"
    },
    {
      metric: "Registry Modifications",
      value: "0",
      status: "safe",
      description: "No persistent registry changes detected"
    },
    {
      metric: "System Services",
      value: "0",
      status: "safe",
      description: "No new services installed or modified"
    }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "text-cyber-green";
      case "medium": return "text-warning";
      case "high": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "safe": return <CheckCircle className="h-4 w-4 text-cyber-green" />;
      case "warning": return <AlertTriangle className="h-4 w-4 text-warning" />;
      case "danger": return <XCircle className="h-4 w-4 text-destructive" />;
      default: return <Info className="h-4 w-4 text-cyber-blue" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4 mb-8">
        <div className="flex justify-center">
          <Eye className="h-12 w-12 text-cyber-blue animate-float" />
        </div>
        <h2 className="text-3xl font-bold text-cyber-blue">
          Expected Output & Analysis
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Understanding what to expect when executing the Trojan simulation 
          and how to interpret the results.
        </p>
      </div>

      <Tabs defaultValue="behavior" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="behavior">Expected Behavior</TabsTrigger>
          <TabsTrigger value="analysis">Analysis Results</TabsTrigger>
          <TabsTrigger value="timeline">Execution Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="behavior" className="space-y-4">
          <div className="grid gap-6">
            {expectedBehaviors.map((category, categoryIndex) => {
              const CategoryIcon = category.icon;
              
              return (
                <Card key={categoryIndex} className="gradient-card border-cyber-blue/20">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <CategoryIcon className="h-6 w-6 text-cyber-blue" />
                      <CardTitle className="text-cyber-blue">{category.category}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {category.items.map((item, itemIndex) => (
                        <div 
                          key={itemIndex}
                          className="flex items-center justify-between p-3 border border-border rounded-lg hover:border-cyber-blue/40 transition-colors"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                              <h4 className="font-semibold">{item.name}</h4>
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${getRiskColor(item.risk)}`}
                              >
                                {item.risk} risk
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-4">
          <Card className="gradient-card border-cyber-green/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Activity className="h-6 w-6 text-cyber-green" />
                <CardTitle className="text-cyber-green">Analysis Summary</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {analysisResults.map((result, index) => (
                  <div 
                    key={index}
                    className="border border-border rounded-lg p-4 hover:border-cyber-green/40 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{result.metric}</h4>
                      {getStatusIcon(result.status)}
                    </div>
                    <div className="text-2xl font-bold text-cyber-green mb-1">
                      {result.value}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {result.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="gradient-card border-warning/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-6 w-6 text-warning" />
                <CardTitle className="text-warning">Key Observations</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-cyber-green">Benign Behaviors:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-cyber-green mt-0.5" />
                        <span>No network communication</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-cyber-green mt-0.5" />
                        <span>No registry persistence</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-cyber-green mt-0.5" />
                        <span>No file encryption/deletion</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-cyber-green mt-0.5" />
                        <span>No privilege escalation</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-warning">Suspicious Activities:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-warning mt-0.5" />
                        <span>Multiple applications launched simultaneously</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-warning mt-0.5" />
                        <span>System information gathering</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-warning mt-0.5" />
                        <span>File creation in temp directory</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-warning mt-0.5" />
                        <span>Automated execution without user consent</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <Card className="gradient-card border-cyber-blue/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Activity className="h-6 w-6 text-cyber-blue" />
                <CardTitle className="text-cyber-blue">Execution Timeline</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { time: "T+0s", event: "Batch script execution begins", type: "start" },
                  { time: "T+1s", event: "Calculator (calc.exe) launched", type: "process" },
                  { time: "T+2s", event: "Notepad (notepad.exe) launched", type: "process" },
                  { time: "T+3s", event: "Paint (mspaint.exe) launched", type: "process" },
                  { time: "T+4s", event: "System Info (msinfo32.exe) launched", type: "process" },
                  { time: "T+5s", event: "Explorer (explorer.exe) launched", type: "process" },
                  { time: "T+6s", event: "SystemInfo command executed", type: "command" },
                  { time: "T+8s", event: "System information saved to temp file", type: "file" },
                  { time: "T+10s", event: "Fake payload messages displayed", type: "display" },
                  { time: "T+15s", event: "Script waits for user input (pause)", type: "wait" },
                  { time: "T+∞", event: "Script terminates on user keypress", type: "end" }
                ].map((event, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 border border-border rounded-lg">
                    <div className="flex-shrink-0">
                      <Badge variant="outline" className="font-mono text-xs">
                        {event.time}
                      </Badge>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">{event.event}</p>
                    </div>
                    <div className="flex-shrink-0">
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${
                          event.type === 'start' ? 'border-cyber-green text-cyber-green' :
                          event.type === 'process' ? 'border-cyber-blue text-cyber-blue' :
                          event.type === 'file' ? 'border-warning text-warning' :
                          event.type === 'end' ? 'border-destructive text-destructive' :
                          'border-muted text-muted-foreground'
                        }`}
                      >
                        {event.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="bg-cyber-blue/10 border border-cyber-blue/20 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <Info className="h-6 w-6 text-cyber-blue mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-cyber-blue mb-2">
              Educational Value
            </h3>
            <p className="text-muted-foreground mb-4">
              This simulation demonstrates common Trojan behaviors in a safe, controlled manner. 
              Real malware would typically perform much more harmful actions such as:
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <strong>Data Theft:</strong> Stealing passwords, personal files, financial information
              </div>
              <div>
                <strong>Backdoor Access:</strong> Installing remote access tools for attackers
              </div>
              <div>
                <strong>System Damage:</strong> Deleting files, corrupting data, ransomware encryption
              </div>
              <div>
                <strong>Network Propagation:</strong> Spreading to other systems on the network
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};