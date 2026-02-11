import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, Lock, Key, Database, Hash, CheckCircle } from 'lucide-react';
import StepCard from '@/components/StepCard';
import { Link } from 'react-router-dom';

const Steps = () => {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [currentModule, setCurrentModule] = useState<'tde' | 'column' | 'integrity'>('tde');

  const handleStepComplete = (stepId: number) => {
    if (!completedSteps.includes(stepId)) {
      setCompletedSteps([...completedSteps, stepId]);
    }
  };

  const tdeSteps = [
    {
      id: 1,
      title: "Create Database Master Key",
      description: "The Database Master Key is the root of the encryption hierarchy. It encrypts all other keys in the database.",
      code: `-- Create a master key for the database
USE master;
GO
CREATE MASTER KEY ENCRYPTION BY PASSWORD = 'StrongPassword123!';
GO`,
      result: "Command(s) completed successfully.\nDatabase Master Key created.",
      concept: "Master Key",
      icon: "key" as const
    },
    {
      id: 2,
      title: "Create Certificate",
      description: "A certificate provides a way to encrypt the Database Encryption Key (DEK) that will be used for TDE.",
      code: `-- Create a certificate protected by the master key
CREATE CERTIFICATE TDE_Certificate
WITH SUBJECT = 'Database Transparent Data Encryption Certificate';
GO`,
      result: "Command(s) completed successfully.\nCertificate 'TDE_Certificate' created.",
      concept: "Certificate",
      icon: "shield" as const
    },
    {
      id: 3,
      title: "Create Database Encryption Key",
      description: "The Database Encryption Key (DEK) is used to encrypt the entire database. It's protected by the certificate.",
      code: `-- Create database encryption key
USE SecurityLab;
GO
CREATE DATABASE ENCRYPTION KEY
WITH ALGORITHM = AES_256
ENCRYPTION BY SERVER CERTIFICATE TDE_Certificate;
GO`,
      result: "Command(s) completed successfully.\nDatabase Encryption Key created.",
      concept: "DEK",
      icon: "database" as const
    },
    {
      id: 4,
      title: "Enable TDE",
      description: "Enable Transparent Data Encryption for the database. This encrypts the entire database at rest.",
      code: `-- Enable TDE on the database
ALTER DATABASE SecurityLab
SET ENCRYPTION ON;
GO`,
      result: "Command(s) completed successfully.\nTDE enabled for database 'SecurityLab'.",
      concept: "TDE",
      icon: "lock" as const
    }
  ];

  const columnSteps = [
    {
      id: 5,
      title: "Create Symmetric Key",
      description: "Create a symmetric key for column-level encryption. This key will encrypt specific sensitive columns.",
      code: `-- Create symmetric key for column encryption
CREATE SYMMETRIC KEY ColumnKey
WITH ALGORITHM = AES_256
ENCRYPTION BY CERTIFICATE TDE_Certificate;
GO`,
      result: "Command(s) completed successfully.\nSymmetric key 'ColumnKey' created.",
      concept: "Symmetric Key",
      icon: "key" as const
    },
    {
      id: 6,
      title: "Create Table with Encrypted Columns",
      description: "Create a table structure where sensitive columns will be encrypted using the symmetric key.",
      code: `-- Create table for storing encrypted data
CREATE TABLE EmployeeData (
    ID INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100),
    SSN VARBINARY(128),  -- Encrypted column
    Salary VARBINARY(128), -- Encrypted column
    Department NVARCHAR(50)
);
GO`,
      result: "Command(s) completed successfully.\nTable 'EmployeeData' created with encrypted columns.",
      concept: "Table Structure",
      icon: "database" as const
    },
    {
      id: 7,
      title: "Insert Encrypted Data",
      description: "Insert data into the table with encryption applied to sensitive columns like SSN and Salary.",
      code: `-- Open symmetric key and insert encrypted data
OPEN SYMMETRIC KEY ColumnKey
DECRYPTION BY CERTIFICATE TDE_Certificate;

INSERT INTO EmployeeData (Name, SSN, Salary, Department)
VALUES (
    'John Doe',
    EncryptByKey(Key_GUID('ColumnKey'), '123-45-6789'),
    EncryptByKey(Key_GUID('ColumnKey'), '75000'),
    'IT'
);

CLOSE SYMMETRIC KEY ColumnKey;
GO`,
      result: "Command(s) completed successfully.\n1 row inserted with encrypted data.",
      concept: "Data Encryption",
      icon: "lock" as const
    },
    {
      id: 8,
      title: "Query Encrypted Data",
      description: "Demonstrate how to decrypt and view encrypted data using the symmetric key.",
      code: `-- Query and decrypt data
OPEN SYMMETRIC KEY ColumnKey
DECRYPTION BY CERTIFICATE TDE_Certificate;

SELECT 
    ID,
    Name,
    CONVERT(VARCHAR, DecryptByKey(SSN)) AS Decrypted_SSN,
    CONVERT(VARCHAR, DecryptByKey(Salary)) AS Decrypted_Salary,
    Department
FROM EmployeeData;

CLOSE SYMMETRIC KEY ColumnKey;
GO`,
      result: "ID  Name      Decrypted_SSN  Decrypted_Salary  Department\n1   John Doe  123-45-6789    75000            IT",
      concept: "Data Decryption",
      icon: "key" as const
    }
  ];

  const integritySteps = [
    {
      id: 9,
      title: "Create Table with Hash Column",
      description: "Create a table that includes a hash column to verify data integrity and detect tampering.",
      code: `-- Create table with integrity checking
CREATE TABLE SecureDocuments (
    DocID INT IDENTITY(1,1) PRIMARY KEY,
    Title NVARCHAR(200),
    Content NVARCHAR(MAX),
    ContentHash VARBINARY(64),  -- Hash for integrity
    CreatedDate DATETIME DEFAULT GETDATE()
);
GO`,
      result: "Command(s) completed successfully.\nTable 'SecureDocuments' created with hash column.",
      concept: "Hash Table",
      icon: "database" as const
    },
    {
      id: 10,
      title: "Insert Data with Hash",
      description: "Insert document data along with a SHA2 hash to ensure data integrity verification.",
      code: `-- Insert data with hash for integrity verification
INSERT INTO SecureDocuments (Title, Content, ContentHash)
VALUES (
    'Confidential Report',
    'This is sensitive financial data...',
    HASHBYTES('SHA2_256', 'This is sensitive financial data...')
);
GO`,
      result: "Command(s) completed successfully.\n1 row inserted with integrity hash.",
      concept: "Hash Generation",
      icon: "hash" as const
    },
    {
      id: 11,
      title: "Verify Data Integrity",
      description: "Check if the stored data matches its hash to detect any unauthorized modifications.",
      code: `-- Verify data integrity by comparing hashes
SELECT 
    DocID,
    Title,
    Content,
    CASE 
        WHEN ContentHash = HASHBYTES('SHA2_256', Content) 
        THEN 'INTEGRITY VERIFIED' 
        ELSE 'INTEGRITY COMPROMISED' 
    END AS IntegrityStatus
FROM SecureDocuments;
GO`,
      result: "DocID  Title               Content                        IntegrityStatus\n1      Confidential Report This is sensitive financial... INTEGRITY VERIFIED",
      concept: "Integrity Check",
      icon: "shield" as const
    }
  ];

  const getStepsForModule = () => {
    switch (currentModule) {
      case 'tde': return tdeSteps;
      case 'column': return columnSteps;
      case 'integrity': return integritySteps;
      default: return tdeSteps;
    }
  };

  const getModuleTitle = () => {
    switch (currentModule) {
      case 'tde': return 'Transparent Data Encryption (TDE)';
      case 'column': return 'Column-Level Encryption';
      case 'integrity': return 'Data Integrity Verification';
      default: return 'TDE';
    }
  };

  const getCompletedStepsForModule = () => {
    const steps = getStepsForModule();
    return steps.filter(step => completedSteps.includes(step.id)).length;
  };

  const currentSteps = getStepsForModule();
  const completedCount = getCompletedStepsForModule();
  const totalSteps = currentSteps.length;
  const isModuleComplete = completedCount === totalSteps;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Virtual Lab Steps
          </h1>
          <p className="text-muted-foreground">
            Follow these step-by-step instructions to master database security concepts
          </p>
        </div>

        {/* Module Selection */}
        <Card className="mb-8 animate-fade-in">
          <CardHeader>
            <CardTitle>Select Learning Module</CardTitle>
            <CardDescription>Choose a security concept to explore</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Button
                variant={currentModule === 'tde' ? 'default' : 'outline'}
                className={`h-auto p-4 flex flex-col items-center space-y-2 ${
                  currentModule === 'tde' ? 'bg-gradient-to-r from-primary to-accent' : ''
                }`}
                onClick={() => setCurrentModule('tde')}
              >
                <Database className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-semibold">TDE</div>
                  <div className="text-xs opacity-80">Transparent Data Encryption</div>
                </div>
              </Button>
              <Button
                variant={currentModule === 'column' ? 'default' : 'outline'}
                className={`h-auto p-4 flex flex-col items-center space-y-2 ${
                  currentModule === 'column' ? 'bg-gradient-to-r from-primary to-accent' : ''
                }`}
                onClick={() => setCurrentModule('column')}
              >
                <Lock className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-semibold">Column Encryption</div>
                  <div className="text-xs opacity-80">Selective Field Encryption</div>
                </div>
              </Button>
              <Button
                variant={currentModule === 'integrity' ? 'default' : 'outline'}
                className={`h-auto p-4 flex flex-col items-center space-y-2 ${
                  currentModule === 'integrity' ? 'bg-gradient-to-r from-primary to-accent' : ''
                }`}
                onClick={() => setCurrentModule('integrity')}
              >
                <Hash className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-semibold">Data Integrity</div>
                  <div className="text-xs opacity-80">Hash Verification</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Progress Indicator */}
        <Card className="mb-8 animate-fade-in">
          <CardContent className="py-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">{getModuleTitle()}</h3>
              <div className="flex items-center space-x-2">
                <Badge variant={isModuleComplete ? 'default' : 'secondary'}>
                  {completedCount}/{totalSteps} Steps
                </Badge>
                {isModuleComplete && <CheckCircle className="h-5 w-5 text-success" />}
              </div>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
                style={{ width: `${(completedCount / totalSteps) * 100}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>

        {/* Steps */}
        <div className="space-y-6">
          {currentSteps.map((step) => (
            <StepCard
              key={step.id}
              stepNumber={step.id}
              title={step.title}
              description={step.description}
              code={step.code}
              result={step.result}
              concept={step.concept}
              icon={step.icon}
              completed={completedSteps.includes(step.id)}
              onComplete={() => handleStepComplete(step.id)}
            />
          ))}
        </div>

        {/* Navigation */}
        {isModuleComplete && (
          <Card className="mt-8 animate-fade-in">
            <CardContent className="py-6 text-center">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <CheckCircle className="h-6 w-6 text-success" />
                <h3 className="text-xl font-semibold">Module Complete!</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Great job! You've completed all steps for {getModuleTitle().toLowerCase()}. 
                Ready to test your knowledge?
              </p>
              <Link to="/quiz">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
                  Take Quiz
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Steps;