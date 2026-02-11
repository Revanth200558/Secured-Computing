import { useState } from 'react';
import QuizComponent from '@/components/QuizComponent';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BrainCircuit, Lock, Database, Hash, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

const Quiz = () => {
  const [selectedQuiz, setSelectedQuiz] = useState<'tde' | 'column' | 'integrity' | null>(null);
  const [completedQuizzes, setCompletedQuizzes] = useState<string[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});

  const handleQuizComplete = (quizType: string, score: number) => {
    if (!completedQuizzes.includes(quizType)) {
      setCompletedQuizzes([...completedQuizzes, quizType]);
    }
    setScores({ ...scores, [quizType]: score });
  };

  const tdeQuestions = [
    {
      id: 1,
      question: "What is the primary purpose of Transparent Data Encryption (TDE)?",
      options: [
        "To encrypt data in transit",
        "To encrypt entire database files at rest",
        "To encrypt only specific columns",
        "To encrypt network communications"
      ],
      correct: 1,
      explanation: "TDE encrypts the entire database at rest, including data files, log files, and backup files, without requiring changes to applications.",
      category: "TDE Concepts"
    },
    {
      id: 2,
      question: "Which component is at the top of the TDE encryption hierarchy?",
      options: [
        "Database Encryption Key (DEK)",
        "Certificate",
        "Database Master Key",
        "Symmetric Key"
      ],
      correct: 2,
      explanation: "The Database Master Key is at the root of the encryption hierarchy and protects all other keys in the database.",
      category: "TDE Hierarchy"
    },
    {
      id: 3,
      question: "What algorithm is commonly used for TDE encryption?",
      options: [
        "DES",
        "AES_128",
        "AES_256",
        "RC4"
      ],
      correct: 2,
      explanation: "AES_256 is the recommended and most secure algorithm for TDE encryption in modern database systems.",
      category: "TDE Implementation"
    },
    {
      id: 4,
      question: "When TDE is enabled, what happens to database performance?",
      options: [
        "Significant performance degradation",
        "No performance impact",
        "Minimal performance impact (3-5%)",
        "Performance improvement"
      ],
      correct: 2,
      explanation: "TDE typically has a minimal performance impact of 3-5% because encryption/decryption happens at the I/O level.",
      category: "TDE Performance"
    },
    {
      id: 5,
      question: "Which statement about TDE is correct?",
      options: [
        "Applications need to be modified to work with TDE",
        "TDE encrypts data in memory",
        "TDE is transparent to applications",
        "TDE only works with specific data types"
      ],
      correct: 2,
      explanation: "TDE is transparent to applications - no code changes are required because encryption/decryption happens automatically at the storage level.",
      category: "TDE Characteristics"
    }
  ];

  const columnQuestions = [
    {
      id: 1,
      question: "What is the main advantage of column-level encryption over TDE?",
      options: [
        "Better performance",
        "Granular control over specific data",
        "Easier to implement",
        "No key management required"
      ],
      correct: 1,
      explanation: "Column-level encryption allows you to encrypt only specific sensitive columns rather than the entire database.",
      category: "Column Encryption"
    },
    {
      id: 2,
      question: "Which function is used to encrypt data in column-level encryption?",
      options: [
        "ENCRYPT()",
        "EncryptByKey()",
        "HASH()",
        "CIPHER()"
      ],
      correct: 1,
      explanation: "EncryptByKey() function is used to encrypt data using a symmetric key in SQL Server.",
      category: "Encryption Functions"
    },
    {
      id: 3,
      question: "What must be opened before encrypting/decrypting column data?",
      options: [
        "Database connection",
        "Certificate",
        "Symmetric key",
        "Master key"
      ],
      correct: 2,
      explanation: "The symmetric key must be opened with OPEN SYMMETRIC KEY before it can be used for encryption or decryption.",
      category: "Key Management"
    },
    {
      id: 4,
      question: "Which data type is typically used for encrypted columns?",
      options: [
        "VARCHAR",
        "NVARCHAR",
        "VARBINARY",
        "TEXT"
      ],
      correct: 2,
      explanation: "VARBINARY is used to store encrypted data as it can handle the binary output from encryption functions.",
      category: "Data Types"
    },
    {
      id: 5,
      question: "What happens if you query an encrypted column without decrypting it?",
      options: [
        "You get an error",
        "You get the original data",
        "You get encrypted binary data",
        "You get NULL values"
      ],
      correct: 2,
      explanation: "Without decryption, you'll see the encrypted binary data, which appears as unreadable bytes.",
      category: "Query Behavior"
    }
  ];

  const integrityQuestions = [
    {
      id: 1,
      question: "What is the primary purpose of data integrity verification using hashes?",
      options: [
        "To encrypt sensitive data",
        "To detect unauthorized data modifications",
        "To improve query performance",
        "To compress data storage"
      ],
      correct: 1,
      explanation: "Hashes are used to detect if data has been tampered with or modified without authorization.",
      category: "Data Integrity"
    },
    {
      id: 2,
      question: "Which hash algorithm is considered most secure for data integrity?",
      options: [
        "MD5",
        "SHA1",
        "SHA2_256",
        "CRC32"
      ],
      correct: 2,
      explanation: "SHA2_256 is currently considered the most secure and is recommended for data integrity verification.",
      category: "Hash Algorithms"
    },
    {
      id: 3,
      question: "What is a key property of cryptographic hash functions?",
      options: [
        "They are reversible",
        "They always produce the same length output",
        "They are slow to compute",
        "They require a key"
      ],
      correct: 1,
      explanation: "Hash functions always produce a fixed-length output regardless of input size, making them predictable and suitable for integrity checks.",
      category: "Hash Properties"
    },
    {
      id: 4,
      question: "How do you verify data integrity using hashes?",
      options: [
        "Decrypt the hash and compare",
        "Re-hash the data and compare with stored hash",
        "Use a different algorithm",
        "Check the hash length"
      ],
      correct: 1,
      explanation: "Data integrity is verified by re-computing the hash of the current data and comparing it with the previously stored hash.",
      category: "Integrity Verification"
    },
    {
      id: 5,
      question: "What does it mean if hash values don't match during verification?",
      options: [
        "The hash algorithm failed",
        "The data has been modified",
        "The storage is corrupted",
        "All of the above are possible"
      ],
      correct: 3,
      explanation: "Hash mismatch could indicate data modification, storage corruption, or other integrity issues - all scenarios require investigation.",
      category: "Integrity Analysis"
    }
  ];

  const getQuestions = () => {
    switch (selectedQuiz) {
      case 'tde': return tdeQuestions;
      case 'column': return columnQuestions;
      case 'integrity': return integrityQuestions;
      default: return [];
    }
  };

  const getQuizTitle = () => {
    switch (selectedQuiz) {
      case 'tde': return 'Transparent Data Encryption Quiz';
      case 'column': return 'Column-Level Encryption Quiz';
      case 'integrity': return 'Data Integrity Verification Quiz';
      default: return 'Quiz';
    }
  };

  const quizModules = [
    {
      id: 'tde' as const,
      title: 'TDE Quiz',
      description: 'Test your knowledge of Transparent Data Encryption',
      icon: Database,
      questions: tdeQuestions.length,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'column' as const,
      title: 'Column Encryption Quiz',
      description: 'Verify understanding of column-level encryption',
      icon: Lock,
      questions: columnQuestions.length,
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'integrity' as const,
      title: 'Data Integrity Quiz',
      description: 'Check knowledge of integrity verification',
      icon: Hash,
      questions: integrityQuestions.length,
      color: 'from-green-500 to-green-600'
    }
  ];

  const overallScore = completedQuizzes.length > 0 
    ? Math.round(Object.values(scores).reduce((sum, score) => sum + score, 0) / completedQuizzes.length)
    : 0;

  if (selectedQuiz) {
    return (
      <div className="min-h-screen bg-background py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Button 
              variant="outline" 
              onClick={() => setSelectedQuiz(null)}
              className="mb-4"
            >
              ← Back to Quiz Selection
            </Button>
          </div>
          <QuizComponent
            questions={getQuestions()}
            title={getQuizTitle()}
            onComplete={(score) => handleQuizComplete(selectedQuiz, score)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mb-4 animate-pulse-glow">
            <BrainCircuit className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Knowledge Assessment
          </h1>
          <p className="text-muted-foreground">
            Test your understanding of database security concepts through interactive quizzes
          </p>
        </div>

        {/* Overall Progress */}
        {completedQuizzes.length > 0 && (
          <Card className="mb-8 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="h-6 w-6 text-primary" />
                <span>Overall Progress</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-primary">{overallScore}%</p>
                  <p className="text-muted-foreground">Average Score</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold">{completedQuizzes.length}/3</p>
                  <p className="text-muted-foreground">Quizzes Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quiz Selection */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {quizModules.map((module) => {
            const Icon = module.icon;
            const isCompleted = completedQuizzes.includes(module.id);
            const score = scores[module.id];

            return (
              <Card 
                key={module.id} 
                className={`hover:shadow-lg transition-all duration-300 cursor-pointer group ${
                  isCompleted ? 'border-success bg-success/5' : 'hover:border-primary/50'
                } animate-fade-in`}
                onClick={() => setSelectedQuiz(module.id)}
              >
                <CardHeader>
                  <div className={`w-12 h-12 bg-gradient-to-r ${module.color} rounded-lg flex items-center justify-center mb-3 group-hover:animate-float`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="flex items-center justify-between">
                    <span>{module.title}</span>
                    {isCompleted && (
                      <Badge variant="default" className="bg-success">
                        {score}%
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {module.questions} questions
                    </span>
                    <Button 
                      size="sm"
                      className={isCompleted ? "bg-success hover:bg-success/90" : "bg-gradient-to-r from-primary to-accent"}
                    >
                      {isCompleted ? 'Retake' : 'Start Quiz'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Completion Message */}
        {completedQuizzes.length === 3 && (
          <Card className="text-center animate-fade-in">
            <CardContent className="py-8">
              <div className="mx-auto w-16 h-16 bg-gradient-to-r from-success to-success/80 rounded-full flex items-center justify-center mb-4 animate-pulse-glow">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Congratulations!</h3>
              <p className="text-muted-foreground mb-6">
                You've completed all database security quizzes. Ready to review your learning?
              </p>
              <Link to="/summary">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
                  View Summary
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Quiz;