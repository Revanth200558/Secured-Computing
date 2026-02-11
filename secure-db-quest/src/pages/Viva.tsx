import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { MessageCircle, ChevronDown, ChevronRight, Database, Lock, Hash, Shield } from 'lucide-react';

const Viva = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const vivaQuestions = [
    {
      category: "TDE Fundamentals",
      icon: Database,
      color: "from-blue-500 to-blue-600",
      questions: [
        {
          question: "What is Transparent Data Encryption and how does it work?",
          answer: "TDE (Transparent Data Encryption) is a technology that encrypts database files at rest without requiring changes to applications. It works by using a Database Encryption Key (DEK) to encrypt data pages before writing them to disk. The DEK is protected by a certificate, which is in turn protected by the Database Master Key. When data is read, it's automatically decrypted, making the process transparent to applications."
        },
        {
          question: "Explain the TDE encryption hierarchy.",
          answer: "The TDE hierarchy consists of: 1) Service Master Key (at SQL Server instance level), 2) Database Master Key (protects certificates), 3) Certificate (protects DEK), and 4) Database Encryption Key (encrypts actual data). This hierarchy ensures that even if one level is compromised, the others provide additional security layers."
        },
        {
          question: "What are the advantages and disadvantages of TDE?",
          answer: "Advantages: Transparent to applications, encrypts entire database, protects against offline attacks, minimal performance impact. Disadvantages: Doesn't protect against authenticated users with proper access, requires additional key management, slight performance overhead (3-5%), doesn't encrypt data in memory or during transmission."
        },
        {
          question: "How do you backup and restore TDE-enabled databases?",
          answer: "For TDE databases, you must backup both the database and the certificate used to encrypt it. Use 'BACKUP CERTIFICATE' to backup the certificate and private key. During restore, first restore the certificate and private key on the target server, then restore the database. Without the certificate, the database cannot be restored or accessed."
        }
      ]
    },
    {
      category: "Column-Level Encryption",
      icon: Lock,
      color: "from-purple-500 to-purple-600",
      questions: [
        {
          question: "When would you choose column-level encryption over TDE?",
          answer: "Choose column-level encryption when: 1) Only specific sensitive columns need protection, 2) You need granular access control, 3) Different columns require different encryption keys, 4) You want to minimize performance impact by encrypting only necessary data, 5) Regulatory requirements specify certain fields must be encrypted with specific algorithms."
        },
        {
          question: "Explain the process of implementing column-level encryption.",
          answer: "Steps: 1) Create Database Master Key, 2) Create Certificate, 3) Create Symmetric Key protected by certificate, 4) Alter table to add VARBINARY columns for encrypted data, 5) Open symmetric key before encryption/decryption operations, 6) Use EncryptByKey() to encrypt and DecryptByKey() to decrypt data, 7) Close symmetric key after operations."
        },
        {
          question: "What are the key management considerations for column encryption?",
          answer: "Key considerations include: Regular key rotation policies, secure storage of certificates and keys, proper backup procedures for keys, implementing least privilege access to keys, monitoring key usage, using strong passwords for key encryption, separating key management from data access, and maintaining key recovery procedures."
        },
        {
          question: "How does column-level encryption affect application development?",
          answer: "Applications must be modified to handle encryption/decryption operations. Developers need to: Open symmetric keys before operations, use encryption functions in INSERT/UPDATE statements, use decryption functions in SELECT statements, handle VARBINARY data types, implement proper error handling for key operations, and ensure keys are properly closed after use."
        }
      ]
    },
    {
      category: "Data Integrity",
      icon: Hash,
      color: "from-green-500 to-green-600",
      questions: [
        {
          question: "How do hash functions ensure data integrity?",
          answer: "Hash functions create a fixed-length digital fingerprint of data. Any change to the original data, no matter how small, produces a completely different hash value. By storing the hash with the data and recalculating it during verification, you can detect if data has been modified, corrupted, or tampered with. This works because hash functions are deterministic and collision-resistant."
        },
        {
          question: "What are the properties of a good cryptographic hash function?",
          answer: "Properties include: 1) Deterministic (same input always produces same hash), 2) Fixed output length regardless of input size, 3) Avalanche effect (small input change drastically changes output), 4) Irreversible (computationally infeasible to derive input from hash), 5) Collision-resistant (extremely difficult to find two inputs with same hash), 6) Fast computation for verification efficiency."
        },
        {
          question: "Compare different hash algorithms (MD5, SHA1, SHA2).",
          answer: "MD5: 128-bit hash, fast but cryptographically broken, vulnerable to collision attacks. SHA1: 160-bit hash, faster than SHA2 but also broken, deprecated for security uses. SHA2 (SHA-256): 256-bit hash, currently secure and recommended, good balance of security and performance. SHA3: Latest standard, different construction than SHA2, provides additional security margin."
        },
        {
          question: "How would you implement integrity checking in a real application?",
          answer: "Implementation steps: 1) Calculate hash when data is created/modified, 2) Store hash alongside data in separate column, 3) Recalculate hash during data retrieval, 4) Compare stored vs. calculated hash, 5) Alert/log if mismatch detected, 6) Implement automatic hash updates on data changes, 7) Use salting for additional security, 8) Regular integrity audits across entire database."
        }
      ]
    },
    {
      category: "Security Best Practices",
      icon: Shield,
      color: "from-red-500 to-red-600",
      questions: [
        {
          question: "What is the principle of defense in depth in database security?",
          answer: "Defense in depth involves implementing multiple overlapping security controls rather than relying on a single security measure. In database security, this includes: network security (firewalls, VPNs), authentication (strong passwords, MFA), authorization (role-based access), encryption (TDE, column-level), auditing (logging, monitoring), backup security, and physical security. If one layer fails, others provide continued protection."
        },
        {
          question: "How do you ensure compliance with data protection regulations?",
          answer: "Compliance requirements: 1) Identify and classify sensitive data, 2) Implement appropriate encryption based on data sensitivity, 3) Maintain audit logs of data access and modifications, 4) Implement data retention and deletion policies, 5) Ensure proper key management and rotation, 6) Regular security assessments and penetration testing, 7) Staff training on security procedures, 8) Document all security policies and procedures."
        },
        {
          question: "What are the performance considerations when implementing database encryption?",
          answer: "Performance impacts: 1) TDE: 3-5% overhead, mainly I/O operations, 2) Column encryption: Higher overhead, depends on encrypted data volume, 3) CPU usage increases for encryption/decryption, 4) Memory usage for key caching, 5) Network traffic may increase with encrypted data. Mitigation strategies: selective encryption, proper indexing strategies, key caching, hardware acceleration, and performance monitoring."
        },
        {
          question: "How do you handle key rotation and certificate renewal?",
          answer: "Key rotation process: 1) Plan rotation schedule based on security policy, 2) Create new keys/certificates before expiration, 3) Gradually migrate encrypted data to new keys, 4) Update applications to use new keys, 5) Securely dispose of old keys after migration, 6) Document the rotation process, 7) Test restoration procedures with new keys, 8) Monitor for any issues during transition period."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mb-6 animate-pulse-glow">
            <MessageCircle className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Viva Questions
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive Q&A preparation for database security interviews and examinations
          </p>
        </div>

        {/* Introduction */}
        <Card className="mb-8 animate-fade-in">
          <CardHeader>
            <CardTitle>Exam Preparation Guide</CardTitle>
            <CardDescription>
              These questions cover key concepts and practical scenarios you may encounter in viva voce examinations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">How to Use This Section:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Click on questions to reveal detailed answers</li>
                  <li>• Study the explanations thoroughly</li>
                  <li>• Practice explaining concepts in your own words</li>
                  <li>• Focus on practical implementation details</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Exam Tips:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Provide concrete examples from the lab</li>
                  <li>• Explain both theory and practical applications</li>
                  <li>• Discuss security implications and trade-offs</li>
                  <li>• Be prepared to write code snippets</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Viva Questions by Category */}
        <div className="space-y-6">
          {vivaQuestions.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <Card key={categoryIndex} className="animate-fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <div className={`w-8 h-8 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <span>{category.category}</span>
                    <Badge variant="outline">{category.questions.length} Questions</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {category.questions.map((qa, questionIndex) => {
                    const globalIndex = categoryIndex * 100 + questionIndex;
                    const isOpen = openItems.includes(globalIndex);
                    
                    return (
                      <Collapsible key={questionIndex}>
                        <CollapsibleTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-between h-auto p-4 text-left hover:bg-muted/50"
                            onClick={() => toggleItem(globalIndex)}
                          >
                            <span className="font-medium">{qa.question}</span>
                            {isOpen ? (
                              <ChevronDown className="h-4 w-4 flex-shrink-0" />
                            ) : (
                              <ChevronRight className="h-4 w-4 flex-shrink-0" />
                            )}
                          </Button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="mt-2">
                          <div className="bg-muted/30 rounded-lg p-4 border-l-4 border-primary">
                            <p className="text-muted-foreground leading-relaxed">
                              {qa.answer}
                            </p>
                          </div>
                        </CollapsibleContent>
                      </Collapsible>
                    );
                  })}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Resources */}
        <Card className="mt-12 animate-fade-in">
          <CardHeader>
            <CardTitle>Additional Study Resources</CardTitle>
            <CardDescription>
              Expand your knowledge with these recommended study materials
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Recommended Reading:</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Microsoft SQL Server Security Documentation</li>
                  <li>• Database Security: Principles and Practices</li>
                  <li>• Cryptography and Network Security by William Stallings</li>
                  <li>• NIST Cybersecurity Framework Guidelines</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Practice Scenarios:</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Design encryption strategy for healthcare data</li>
                  <li>• Implement PCI DSS compliance requirements</li>
                  <li>• Create disaster recovery plan for encrypted databases</li>
                  <li>• Develop key management policies for enterprise</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center mt-12 animate-fade-in">
          <h3 className="text-2xl font-bold mb-4">Ready to Test Your Knowledge?</h3>
          <p className="text-muted-foreground mb-6">
            Review the lab steps and take the quizzes to reinforce your understanding.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
              <a href="/steps">Review Lab Steps</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/quiz">Take Quizzes</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Viva;