import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  Shield, 
  AlertTriangle, 
  Zap, 
  Eye, 
  Lock,
  Users,
  Globe
} from "lucide-react";

export const Theory = () => {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-4 mb-8">
        <div className="flex justify-center">
          <BookOpen className="h-12 w-12 text-cyber-blue animate-float" />
        </div>
        <h2 className="text-3xl font-bold text-cyber-blue">
          Theoretical Foundation
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Understanding the fundamental concepts of Trojan horse malware, 
          their mechanisms, and defensive strategies.
        </p>
      </div>

      <Tabs defaultValue="trojan-basics" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trojan-basics">Trojan Basics</TabsTrigger>
          <TabsTrigger value="mechanisms">Attack Mechanisms</TabsTrigger>
          <TabsTrigger value="detection">Detection Methods</TabsTrigger>
          <TabsTrigger value="prevention">Prevention</TabsTrigger>
        </TabsList>

        <TabsContent value="trojan-basics" className="space-y-4">
          <Card className="gradient-card border-cyber-blue/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-cyber-blue" />
                <CardTitle className="text-cyber-blue">What is a Trojan Horse?</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                A Trojan horse (or simply "Trojan") is a type of malware that disguises itself 
                as legitimate software to trick users into installing it. Unlike viruses or worms, 
                Trojans do not replicate themselves but rely on social engineering to spread.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold text-cyber-green">Characteristics:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-green mt-1.5"></div>
                      <span>Appears legitimate to users</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-green mt-1.5"></div>
                      <span>Contains hidden malicious functionality</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-green mt-1.5"></div>
                      <span>Does not self-replicate</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-green mt-1.5"></div>
                      <span>Requires user interaction to execute</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-destructive">Common Types:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-destructive mt-1.5"></div>
                      <span>Backdoor Trojans</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-destructive mt-1.5"></div>
                      <span>Banking Trojans</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-destructive mt-1.5"></div>
                      <span>RAT (Remote Access Trojans)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-destructive mt-1.5"></div>
                      <span>Rootkit Trojans</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mechanisms" className="space-y-4">
          <Card className="gradient-card border-warning/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Zap className="h-6 w-6 text-warning" />
                <CardTitle className="text-warning">Attack Mechanisms</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                <div className="border border-border rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Users className="h-5 w-5 text-cyber-blue" />
                    <h4 className="font-semibold">Social Engineering</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Trojans often use psychological manipulation to convince users to download 
                    and execute them. This includes fake software updates, enticing downloads, 
                    or disguising as useful utilities.
                  </p>
                </div>
                
                <div className="border border-border rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Eye className="h-5 w-5 text-cyber-green" />
                    <h4 className="font-semibold">Stealth Techniques</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Modern Trojans employ various stealth techniques including process injection, 
                    rootkit capabilities, and anti-analysis methods to avoid detection by security software.
                  </p>
                </div>
                
                <div className="border border-border rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Globe className="h-5 w-5 text-cyber-purple" />
                    <h4 className="font-semibold">Command & Control</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Many Trojans establish communication with remote command and control (C&C) servers 
                    to receive instructions, exfiltrate data, or download additional malicious payloads.
                  </p>
                </div>
              </div>
              
              <div className="bg-muted/20 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-cyber-orange">Payload Examples:</h4>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div>• Data theft and exfiltration</div>
                  <div>• Keylogging and credential harvesting</div>
                  <div>• System backdoor installation</div>
                  <div>• Cryptocurrency mining</div>
                  <div>• Ransomware deployment</div>
                  <div>• Botnet participation</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="detection" className="space-y-4">
          <Card className="gradient-card border-cyber-green/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Eye className="h-6 w-6 text-cyber-green" />
                <CardTitle className="text-cyber-green">Detection Methods</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-cyber-blue">Static Analysis</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-blue mt-1.5"></div>
                      <span>File signature analysis</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-blue mt-1.5"></div>
                      <span>Hash-based detection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-blue mt-1.5"></div>
                      <span>String analysis</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-blue mt-1.5"></div>
                      <span>Metadata examination</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-cyber-green">Dynamic Analysis</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-green mt-1.5"></div>
                      <span>Behavioral monitoring</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-green mt-1.5"></div>
                      <span>Network traffic analysis</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-green mt-1.5"></div>
                      <span>System call monitoring</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyber-green mt-1.5"></div>
                      <span>Sandbox execution</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="border border-cyber-blue/20 rounded-lg p-4 bg-cyber-blue/5">
                <h4 className="font-semibold mb-2">Modern Detection Technologies</h4>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <strong>Machine Learning:</strong> AI-powered behavioral analysis
                  </div>
                  <div>
                    <strong>Heuristics:</strong> Pattern-based suspicious activity detection
                  </div>
                  <div>
                    <strong>Cloud Security:</strong> Real-time threat intelligence
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prevention" className="space-y-4">
          <Card className="gradient-card border-cyber-green/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Lock className="h-6 w-6 text-cyber-green" />
                <CardTitle className="text-cyber-green">Prevention Strategies</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="border border-border rounded-lg p-4">
                    <h4 className="font-semibold mb-3 text-cyber-blue">Technical Controls</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Regular software updates</li>
                      <li>• Endpoint detection and response (EDR)</li>
                      <li>• Application whitelisting</li>
                      <li>• Network segmentation</li>
                      <li>• Email security gateways</li>
                    </ul>
                  </div>
                  
                  <div className="border border-border rounded-lg p-4">
                    <h4 className="font-semibold mb-3 text-cyber-green">User Education</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Security awareness training</li>
                      <li>• Phishing simulation exercises</li>
                      <li>• Safe downloading practices</li>
                      <li>• Social engineering awareness</li>
                      <li>• Incident reporting procedures</li>
                    </ul>
                  </div>
                </div>
                
                <div className="bg-muted/20 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3 text-warning">Best Practices</h4>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Principle of Least Privilege:</strong> Limit user permissions to minimum required
                    </div>
                    <div>
                      <strong>Defense in Depth:</strong> Multiple layers of security controls
                    </div>
                    <div>
                      <strong>Regular Backups:</strong> Maintain secure, tested backup systems
                    </div>
                    <div>
                      <strong>Incident Response:</strong> Prepared response and recovery procedures
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};