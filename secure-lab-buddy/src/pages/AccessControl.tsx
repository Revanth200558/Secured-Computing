import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { CodeBlock } from "@/components/CodeBlock";
import { 
  Users, 
  Key, 
  Shield, 
  Lock,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Play,
  Copy
} from "lucide-react";

interface AccessControlProps {
  onStepComplete: () => void;
}

const AccessControl = ({ onStepComplete }: AccessControlProps) => {
  const [currentDemo, setCurrentDemo] = useState("roles");
  const [isCompleted, setIsCompleted] = useState(false);

  const roles = [
    {
      name: "Database Administrator",
      permissions: ["CREATE", "ALTER", "DROP", "SELECT", "INSERT", "UPDATE", "DELETE", "GRANT"],
      color: "destructive",
      description: "Full database access and management"
    },
    {
      name: "Developer",
      permissions: ["SELECT", "INSERT", "UPDATE", "DELETE"],
      color: "accent",
      description: "Read and write access to application data"
    },
    {
      name: "Analyst",
      permissions: ["SELECT"],
      color: "info",
      description: "Read-only access for reporting and analysis"
    },
    {
      name: "Guest",
      permissions: ["SELECT (limited)"],
      color: "muted",
      description: "Restricted read access to specific tables"
    }
  ];

  const sqlExamples = {
    createRole: `-- Create different user roles
CREATE ROLE db_admin;
CREATE ROLE app_developer;
CREATE ROLE data_analyst;
CREATE ROLE guest_user;

-- Grant permissions to roles
GRANT ALL PRIVILEGES ON *.* TO 'db_admin';
GRANT SELECT, INSERT, UPDATE, DELETE ON app_db.* TO 'app_developer';
GRANT SELECT ON app_db.reports_view TO 'data_analyst';
GRANT SELECT ON app_db.public_data TO 'guest_user';`,

    createUser: `-- Create users and assign roles
CREATE USER 'admin_user'@'localhost' IDENTIFIED BY 'SecurePass123!';
CREATE USER 'dev_user'@'localhost' IDENTIFIED BY 'DevPass456!';
CREATE USER 'analyst_user'@'localhost' IDENTIFIED BY 'AnalystPass789!';

-- Assign roles to users
GRANT db_admin TO 'admin_user'@'localhost';
GRANT app_developer TO 'dev_user'@'localhost';
GRANT data_analyst TO 'analyst_user'@'localhost';`,

    permissions: `-- Fine-grained permission control
GRANT SELECT, INSERT ON customers TO 'sales_team';
GRANT SELECT ON orders TO 'support_team';
GRANT UPDATE(email, phone) ON customers TO 'customer_service';

-- Revoke permissions when needed
REVOKE DELETE ON customers FROM 'sales_team';

-- Check user permissions
SHOW GRANTS FOR 'dev_user'@'localhost';`
  };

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
            <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-4 py-2 mb-4">
              <Users className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium">Step 3 of 7</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Access Control Implementation</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Learn to implement role-based access control (RBAC) to manage user permissions effectively.
            </p>
          </div>

          {/* Role Hierarchy Visualization */}
          <Card className="mb-8 animate-slide-in-right">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-primary" />
                Role-Based Access Control (RBAC)
              </CardTitle>
              <CardDescription>
                Understanding different user roles and their permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {roles.map((role, index) => (
                  <div
                    key={role.name}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 hover:shadow-card animate-fade-in bg-${role.color}/5 border-${role.color}/20`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">{role.name}</h3>
                      <Badge variant={role.color as any}>{role.permissions.length} permissions</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{role.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {role.permissions.slice(0, 3).map((permission) => (
                        <span
                          key={permission}
                          className="text-xs px-2 py-1 bg-background rounded border"
                        >
                          {permission}
                        </span>
                      ))}
                      {role.permissions.length > 3 && (
                        <span className="text-xs px-2 py-1 bg-muted rounded">
                          +{role.permissions.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Interactive Demo */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="w-6 h-6 text-accent" />
                Interactive SQL Implementation
              </CardTitle>
              <CardDescription>
                Step-by-step implementation of access control
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={currentDemo} onValueChange={setCurrentDemo}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="roles">Create Roles</TabsTrigger>
                  <TabsTrigger value="users">Create Users</TabsTrigger>
                  <TabsTrigger value="permissions">Manage Permissions</TabsTrigger>
                </TabsList>
                
                <TabsContent value="roles" className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                    <h3 className="text-lg font-semibold">Create Database Roles</h3>
                  </div>
                  <CodeBlock 
                    code={sqlExamples.createRole}
                    language="sql"
                    title="Role Creation SQL"
                  />
                  <div className="bg-info/10 p-4 rounded-lg">
                    <p className="text-sm">
                      <strong>Best Practice:</strong> Create roles based on job functions rather than individual users. 
                      This makes permission management easier and more scalable.
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="users" className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                    <h3 className="text-lg font-semibold">Create Users and Assign Roles</h3>
                  </div>
                  <CodeBlock 
                    code={sqlExamples.createUser}
                    language="sql"
                    title="User Creation and Role Assignment"
                  />
                  <div className="bg-secondary/10 p-4 rounded-lg">
                    <p className="text-sm">
                      <strong>Security Tip:</strong> Always use strong passwords and consider implementing 
                      password policies and multi-factor authentication.
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="permissions" className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                    <h3 className="text-lg font-semibold">Fine-Grained Permission Control</h3>
                  </div>
                  <CodeBlock 
                    code={sqlExamples.permissions}
                    language="sql"
                    title="Permission Management"
                  />
                  <div className="bg-accent/10 p-4 rounded-lg">
                    <p className="text-sm">
                      <strong>Principle of Least Privilege:</strong> Grant only the minimum permissions 
                      necessary for users to perform their job functions.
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
                Access Control Best Practices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-primary" />
                    Security Guidelines:
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Implement principle of least privilege</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Regular access reviews and audits</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Separate duties and roles appropriately</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Use temporary access for special tasks</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Key className="w-4 h-4 text-accent" />
                    Implementation Tips:
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Document all roles and permissions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Automate user provisioning processes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Monitor and log access activities</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-secondary mt-0.5" />
                      <span className="text-sm">Regularly update and maintain roles</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Link to="/threats">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous: Database Threats
              </Button>
            </Link>

            {!isCompleted ? (
              <Button onClick={handleComplete} className="animate-pulse-glow">
                Mark as Complete
                <CheckCircle className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Link to="/authentication">
                <Button className="animate-pulse-glow">
                  Next: Authentication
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

export default AccessControl;