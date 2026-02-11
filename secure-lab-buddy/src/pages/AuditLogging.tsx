import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { CodeBlock } from "@/components/CodeBlock";
import { 
  FileText, 
  Activity, 
  Database, 
  Shield,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Eye,
  AlertCircle,
  Clock
} from "lucide-react";

interface AuditLoggingProps {
  onStepComplete: () => void;
}

const AuditLogging = ({ onStepComplete }: AuditLoggingProps) => {
  const [isCompleted, setIsCompleted] = useState(false);
  const [logEntries, setLogEntries] = useState<any[]>([]);

  useEffect(() => {
    // Simulate real-time log entries
    const interval = setInterval(() => {
      const newEntry = {
        id: Date.now(),
        timestamp: new Date().toLocaleTimeString(),
        user: ['admin_user', 'dev_user', 'analyst_user'][Math.floor(Math.random() * 3)],
        action: ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'LOGIN'][Math.floor(Math.random() * 5)],
        table: ['users', 'orders', 'products', 'customers'][Math.floor(Math.random() * 4)],
        status: Math.random() > 0.1 ? 'SUCCESS' : 'FAILED'
      };
      
      setLogEntries(prev => [newEntry, ...prev.slice(0, 9)]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const auditSetupExamples = {
    enable: `-- Enable SQL Server Audit
-- Step 1: Create Server Audit
CREATE SERVER AUDIT [DatabaseSecurityAudit]
TO FILE (
    FILEPATH = 'C:\\AuditLogs\\',
    MAXSIZE = 100 MB,
    MAX_ROLLOVER_FILES = 10,
    RESERVE_DISK_SPACE = OFF
)
WITH (
    QUEUE_DELAY = 1000,
    ON_FAILURE = CONTINUE
);

-- Step 2: Enable the Server Audit
ALTER SERVER AUDIT [DatabaseSecurityAudit] WITH (STATE = ON);`,

    database: `-- Create Database Audit Specification
USE [YourDatabase];
CREATE DATABASE AUDIT SPECIFICATION [DatabaseAuditSpec]
FOR SERVER AUDIT [DatabaseSecurityAudit]
ADD (
    -- Audit all SELECT, INSERT, UPDATE, DELETE operations
    SELECT, INSERT, UPDATE, DELETE ON SCHEMA::[dbo] BY [public]
),
ADD (
    -- Audit login events
    SUCCESSFUL_LOGIN_GROUP,
    FAILED_LOGIN_GROUP
),
ADD (
    -- Audit database role membership changes
    DATABASE_ROLE_MEMBER_CHANGE_GROUP
);

-- Enable the Database Audit Specification
ALTER DATABASE AUDIT SPECIFICATION [DatabaseAuditSpec] WITH (STATE = ON);`,

    monitoring: `-- Query audit logs
SELECT 
    event_time,
    action_id,
    succeeded,
    server_principal_name,
    database_name,
    schema_name,
    object_name,
    statement
FROM sys.fn_get_audit_file('C:\\AuditLogs\\*.sqlaudit', NULL, NULL)
WHERE event_time >= DATEADD(hour, -24, GETDATE())
ORDER BY event_time DESC;

-- Create alert for failed login attempts
EXEC msdb.dbo.sp_add_alert
    @name = 'Failed Login Alert',
    @message_id = 18456, -- Login failed message
    @severity = 0,
    @notification_message = 'Multiple failed login attempts detected';`
  };

  const auditEvents = [
    {
      category: "Authentication",
      events: ["Login Success", "Login Failure", "Logout", "Password Change"],
      importance: "Critical",
      color: "destructive"
    },
    {
      category: "Data Access",
      events: ["SELECT queries", "Data export", "Bulk operations", "Schema access"],
      importance: "High",
      color: "accent"
    },
    {
      category: "Data Modification",
      events: ["INSERT", "UPDATE", "DELETE", "TRUNCATE"],
      importance: "High",
      color: "info"
    },
    {
      category: "Administrative",
      events: ["User creation", "Permission grants", "Schema changes", "Backup operations"],
      importance: "Medium",
      color: "secondary"
    }
  ];

  const handleComplete = () => {
    setIsCompleted(true);
    onStepComplete();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-info/10 rounded-full px-4 py-2 mb-4">
              <FileText className="w-4 h-4 text-info" />
              <span className="text-sm font-medium">Step 5 of 7</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Audit Logging Implementation</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Learn to implement comprehensive audit logging to track and monitor all database activities for security and compliance.
            </p>
          </div>

          {/* Live Audit Log Simulation */}
          <Card className="mb-8 animate-slide-in-right">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-6 h-6 text-primary animate-pulse" />
                Live Audit Log Monitor
                <Badge variant="secondary" className="ml-auto">Simulated</Badge>
              </CardTitle>
              <CardDescription>
                Real-time database activity monitoring (simulated for demonstration)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {logEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className={`flex items-center justify-between p-3 rounded-lg text-sm ${
                      entry.status === 'SUCCESS' 
                        ? 'bg-secondary/10 border border-secondary/20' 
                        : 'bg-destructive/10 border border-destructive/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        entry.status === 'SUCCESS' ? 'bg-secondary' : 'bg-destructive'
                      }`}></div>
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="font-mono">{entry.timestamp}</span>
                      <Badge variant="outline">{entry.user}</Badge>
                      <span className="font-medium">{entry.action}</span>
                      <span className="text-muted-foreground">on {entry.table}</span>
                    </div>
                    <Badge variant={entry.status === 'SUCCESS' ? 'secondary' : 'destructive'}>
                      {entry.status}
                    </Badge>
                  </div>
                ))}
                {logEntries.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    Waiting for audit events...
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Audit Event Categories */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-primary" />
                Audit Event Categories
              </CardTitle>
              <CardDescription>
                Understanding what events to audit for comprehensive security monitoring
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {auditEvents.map((category, index) => (
                  <div
                    key={category.category}
                    className={`p-4 rounded-lg border animate-fade-in bg-${category.color}/5 border-${category.color}/20`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">{category.category}</h3>
                      <Badge variant={category.color as any}>{category.importance}</Badge>
                    </div>
                    <div className="space-y-2">
                      {category.events.map((event) => (
                        <div key={event} className="flex items-center gap-2 text-sm">
                          <Eye className="w-3 h-3 text-muted-foreground" />
                          <span>{event}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Implementation Guide */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-6 h-6 text-accent" />
                Audit Implementation Guide
              </CardTitle>
              <CardDescription>
                Step-by-step setup of SQL Server audit logging
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="enable">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="enable">Enable Audit</TabsTrigger>
                  <TabsTrigger value="database">Configure Events</TabsTrigger>
                  <TabsTrigger value="monitoring">Monitor & Query</TabsTrigger>
                </TabsList>
                
                <TabsContent value="enable" className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                    <h3 className="text-lg font-semibold">Create and Enable Server Audit</h3>
                  </div>
                  <CodeBlock 
                    code={auditSetupExamples.enable}
                    language="sql"
                    title="Server Audit Setup"
                  />
                  <div className="bg-primary/10 p-4 rounded-lg">
                    <p className="text-sm">
                      <strong>File Path:</strong> Ensure the audit file path exists and SQL Server 
                      service account has write permissions to the directory.
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="database" className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                    <h3 className="text-lg font-semibold">Configure Database Audit Specification</h3>
                  </div>
                  <CodeBlock 
                    code={auditSetupExamples.database}
                    language="sql"
                    title="Database Audit Configuration"
                  />
                  <div className="bg-accent/10 p-4 rounded-lg">
                    <p className="text-sm">
                      <strong>Performance Impact:</strong> Consider the performance impact of auditing. 
                      Start with critical events and expand based on requirements.
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="monitoring" className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-info text-info-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                    <h3 className="text-lg font-semibold">Monitor and Query Audit Logs</h3>
                  </div>
                  <CodeBlock 
                    code={auditSetupExamples.monitoring}
                    language="sql"
                    title="Audit Log Monitoring"
                  />
                  <div className="bg-info/10 p-4 rounded-lg">
                    <p className="text-sm">
                      <strong>Automation:</strong> Set up automated alerts and regular log reviews 
                      to detect suspicious activities promptly.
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
                Audit Logging Best Practices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-primary" />
                    Log Management:
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Secure audit log storage</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Regular log rotation and archival</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Tamper-proof log protection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Centralized log collection</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-accent" />
                    Monitoring & Response:
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Real-time anomaly detection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Automated incident response</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Regular audit reviews</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Compliance reporting</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Link to="/authentication">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous: Authentication
              </Button>
            </Link>

            {!isCompleted ? (
              <Button onClick={handleComplete} className="animate-pulse-glow">
                Mark as Complete
                <CheckCircle className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Link to="/quiz">
                <Button className="animate-pulse-glow">
                  Next: Knowledge Quiz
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

export default AuditLogging;