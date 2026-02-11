import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { CodeBlock } from "@/components/CodeBlock";
import { 
  Key, 
  Shield, 
  Lock, 
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  Server
} from "lucide-react";

interface AuthenticationProps {
  onStepComplete: () => void;
}

const Authentication = ({ onStepComplete }: AuthenticationProps) => {
  const [passwordTest, setPasswordTest] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const getPasswordStrength = (password: string) => {
    let score = 0;
    if (password.length >= 8) score += 25;
    if (/[a-z]/.test(password)) score += 25;
    if (/[A-Z]/.test(password)) score += 25;
    if (/[0-9]/.test(password)) score += 15;
    if (/[^A-Za-z0-9]/.test(password)) score += 10;
    return Math.min(score, 100);
  };

  const getStrengthLabel = (score: number) => {
    if (score < 40) return { label: "Weak", color: "destructive" };
    if (score < 70) return { label: "Medium", color: "accent" };
    return { label: "Strong", color: "secondary" };
  };

  const authenticationMethods = {
    sql: `-- SQL Server Authentication Setup
-- Create login with strong password policy
CREATE LOGIN [AppUser] WITH PASSWORD = 'ComplexPass123!',
    CHECK_POLICY = ON,
    CHECK_EXPIRATION = ON;

-- Create user in database
USE [AppDatabase];
CREATE USER [AppUser] FOR LOGIN [AppUser];

-- Set password policy
ALTER LOGIN [AppUser] WITH PASSWORD = 'NewComplexPass456!'
    OLD_PASSWORD = 'ComplexPass123!';`,

    windows: `-- Windows Authentication Setup
-- Create Windows login
CREATE LOGIN [DOMAIN\\AppUser] FROM WINDOWS;

-- Create user in database
USE [AppDatabase];
CREATE USER [AppUser] FOR LOGIN [DOMAIN\\AppUser];

-- Grant permissions
GRANT SELECT, INSERT, UPDATE ON dbo.Users TO [AppUser];`,

    multiFactor: `-- Multi-Factor Authentication Configuration
-- Enable MFA for SQL Server (Azure SQL)
-- Configure through Azure Portal or PowerShell

# PowerShell example for Azure SQL
Set-AzSqlServerActiveDirectoryAdministrator 
    -ResourceGroupName "MyResourceGroup" 
    -ServerName "MyServer" 
    -DisplayName "DBA Team"

# Enable MFA requirement
Set-AzSqlDatabaseAuditingPolicy 
    -ResourceGroupName "MyResourceGroup" 
    -ServerName "MyServer" 
    -DatabaseName "MyDatabase" 
    -AuditType "Table" 
    -StorageAccountName "MyStorageAccount"`
  };

  const handleComplete = () => {
    setIsCompleted(true);
    onStepComplete();
  };

  const passwordStrength = getPasswordStrength(passwordTest);
  const strengthInfo = getStrengthLabel(passwordStrength);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-accent/10 rounded-full px-4 py-2 mb-4">
              <Key className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium">Step 4 of 7</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Authentication Configuration</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Implement secure authentication methods to verify user identities and protect database access.
            </p>
          </div>

          {/* Authentication Methods Comparison */}
          <Card className="mb-8 animate-slide-in-right">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-primary" />
                Authentication Methods
              </CardTitle>
              <CardDescription>
                Compare different authentication approaches and their security implications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Server className="w-5 h-5 text-primary" />
                      <h3 className="font-semibold">SQL Authentication</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Database manages usernames and passwords internally
                    </p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-3 h-3 text-secondary" />
                        <span>Cross-platform compatibility</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-3 h-3 text-secondary" />
                        <span>Fine-grained control</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <AlertTriangle className="w-3 h-3 text-destructive" />
                        <span>Password management overhead</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-info/5 border border-info/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Lock className="w-5 h-5 text-info" />
                      <h3 className="font-semibold">Windows Authentication</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Leverages Windows domain credentials for authentication
                    </p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-3 h-3 text-secondary" />
                        <span>Single sign-on capability</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-3 h-3 text-secondary" />
                        <span>Centralized management</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <AlertTriangle className="w-3 h-3 text-destructive" />
                        <span>Windows-only environments</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-secondary/5 border border-secondary/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Key className="w-5 h-5 text-secondary" />
                      <h3 className="font-semibold">Multi-Factor Authentication</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Additional security layer beyond passwords
                    </p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-3 h-3 text-secondary" />
                        <span>Enhanced security</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-3 h-3 text-secondary" />
                        <span>Compliance requirements</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <AlertTriangle className="w-3 h-3 text-destructive" />
                        <span>Increased complexity</span>
                      </div>
                    </div>
                  </div>

                  {/* Password Strength Tester */}
                  <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Eye className="w-5 h-5 text-accent" />
                      Password Strength Tester
                    </h3>
                    <div className="space-y-3">
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Test password strength..."
                          value={passwordTest}
                          onChange={(e) => setPasswordTest(e.target.value)}
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                      </div>
                      {passwordTest && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Strength:</span>
                            <span className={`font-medium text-${strengthInfo.color}`}>
                              {strengthInfo.label} ({passwordStrength}%)
                            </span>
                          </div>
                          <Progress value={passwordStrength} className="h-2" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Implementation Examples */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-6 h-6 text-accent" />
                Implementation Examples
              </CardTitle>
              <CardDescription>
                Step-by-step authentication setup for different methods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="sql">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="sql">SQL Authentication</TabsTrigger>
                  <TabsTrigger value="windows">Windows Auth</TabsTrigger>
                  <TabsTrigger value="mfa">Multi-Factor</TabsTrigger>
                </TabsList>
                
                <TabsContent value="sql" className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                    <h3 className="text-lg font-semibold">SQL Server Authentication Setup</h3>
                  </div>
                  <CodeBlock 
                    code={authenticationMethods.sql}
                    language="sql"
                    title="SQL Authentication Configuration"
                  />
                  <div className="bg-primary/10 p-4 rounded-lg">
                    <p className="text-sm">
                      <strong>Security Best Practice:</strong> Always enforce password policies and 
                      regular password expiration for SQL authentication.
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="windows" className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-info text-info-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                    <h3 className="text-lg font-semibold">Windows Authentication Setup</h3>
                  </div>
                  <CodeBlock 
                    code={authenticationMethods.windows}
                    language="sql"
                    title="Windows Authentication Configuration"
                  />
                  <div className="bg-info/10 p-4 rounded-lg">
                    <p className="text-sm">
                      <strong>Advantage:</strong> Windows Authentication provides single sign-on 
                      capabilities and leverages existing domain security policies.
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="mfa" className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                    <h3 className="text-lg font-semibold">Multi-Factor Authentication</h3>
                  </div>
                  <CodeBlock 
                    code={authenticationMethods.multiFactor}
                    language="powershell"
                    title="MFA Configuration (Azure SQL)"
                  />
                  <div className="bg-secondary/10 p-4 rounded-lg">
                    <p className="text-sm">
                      <strong>Enhanced Security:</strong> MFA adds an additional layer of security 
                      by requiring multiple forms of verification.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Best Practices */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-secondary" />
                Authentication Best Practices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-primary" />
                    Password Security:
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Enforce strong password policies</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Implement password expiration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Prevent password reuse</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Use password encryption</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Key className="w-4 h-4 text-accent" />
                    Access Management:
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Implement account lockout policies</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Monitor failed login attempts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Regular access reviews</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Disable unused accounts</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Link to="/access-control">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous: Access Control
              </Button>
            </Link>

            {!isCompleted ? (
              <Button onClick={handleComplete} className="animate-pulse-glow">
                Mark as Complete
                <CheckCircle className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Link to="/audit-logging">
                <Button className="animate-pulse-glow">
                  Next: Audit Logging
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Authentication;