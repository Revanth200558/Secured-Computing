import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, BookOpen, Globe, FileText, Video } from "lucide-react";

export const References = () => {
  const references = [
    {
      category: "Academic Papers",
      icon: FileText,
      items: [
        {
          title: "Malware Detection and Analysis: A Review",
          author: "IEEE Computer Society",
          type: "Research Paper",
          description: "Comprehensive review of malware detection techniques and analysis methods."
        },
        {
          title: "Advanced Persistent Threats and Trojan Analysis",
          author: "ACM Computing Surveys",
          type: "Survey Paper",
          description: "In-depth analysis of modern Trojan techniques and defensive strategies."
        }
      ]
    },
    {
      category: "Documentation & Standards",
      icon: BookOpen,
      items: [
        {
          title: "NIST Cybersecurity Framework",
          author: "National Institute of Standards and Technology",
          type: "Framework",
          description: "Comprehensive cybersecurity framework including malware defense strategies."
        },
        {
          title: "MITRE ATT&CK Framework",
          author: "MITRE Corporation",
          type: "Knowledge Base",
          description: "Adversarial tactics, techniques, and common knowledge base for Trojans."
        },
        {
          title: "OWASP Testing Guide",
          author: "Open Web Application Security Project",
          type: "Testing Guide",
          description: "Security testing methodologies including malware analysis techniques."
        }
      ]
    },
    {
      category: "Tools & Resources",
      icon: Globe,
      items: [
        {
          title: "VirusTotal",
          author: "Google",
          type: "Online Service",
          description: "Free service for analyzing suspicious files and URLs for malware detection."
        },
        {
          title: "Hybrid Analysis",
          author: "CrowdStrike",
          type: "Sandbox",
          description: "Free malware analysis service with detailed behavioral reports."
        },
        {
          title: "VirtualBox",
          author: "Oracle",
          type: "Virtualization",
          description: "Free virtualization software for creating isolated analysis environments."
        }
      ]
    },
    {
      category: "Educational Videos",
      icon: Video,
      items: [
        {
          title: "Malware Analysis Fundamentals",
          author: "SANS Institute",
          type: "Video Course",
          description: "Comprehensive video series on malware analysis techniques and tools."
        },
        {
          title: "Virtual Machine Security Setup",
          author: "Cybrary",
          type: "Tutorial",
          description: "Step-by-step guide for setting up secure virtual environments."
        }
      ]
    }
  ];

  const certifications = [
    {
      name: "CEH (Certified Ethical Hacker)",
      organization: "EC-Council",
      description: "Comprehensive certification covering ethical hacking and malware analysis"
    },
    {
      name: "GCIH (GIAC Certified Incident Handler)",
      organization: "SANS Institute",
      description: "Incident handling certification including malware analysis skills"
    },
    {
      name: "GCFA (GIAC Certified Forensic Analyst)",
      organization: "SANS Institute",
      description: "Digital forensics certification with malware analysis components"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4 mb-8">
        <div className="flex justify-center">
          <ExternalLink className="h-12 w-12 text-cyber-blue animate-float" />
        </div>
        <h2 className="text-3xl font-bold text-cyber-blue">
          References & Further Learning
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Curated resources for deepening your understanding of malware analysis, 
          cybersecurity, and defensive techniques.
        </p>
      </div>

      <div className="space-y-6">
        {references.map((category, categoryIndex) => {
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
                <div className="grid gap-4">
                  {category.items.map((item, itemIndex) => (
                    <div 
                      key={itemIndex}
                      className="border border-border rounded-lg p-4 hover:border-cyber-blue/40 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-3">
                            <h4 className="font-semibold text-foreground">{item.title}</h4>
                            <Badge variant="outline" className="text-xs">
                              {item.type}
                            </Badge>
                          </div>
                          <p className="text-sm text-cyber-green">{item.author}</p>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="gradient-card border-cyber-green/20">
        <CardHeader>
          <div className="flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-cyber-green" />
            <CardTitle className="text-cyber-green">Professional Certifications</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="border border-border rounded-lg p-4 text-center hover:border-cyber-green/40 transition-colors"
              >
                <h4 className="font-semibold mb-2">{cert.name}</h4>
                <p className="text-sm text-cyber-green mb-3">{cert.organization}</p>
                <p className="text-xs text-muted-foreground">{cert.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="gradient-card border-warning/20">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Globe className="h-6 w-6 text-warning" />
            <CardTitle className="text-warning">Online Communities</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold">Forums & Communities</h4>
              <ul className="space-y-2 text-sm">
                <li>• /r/Malware (Reddit)</li>
                <li>• MalwareTips Community</li>
                <li>• Wilders Security Forums</li>
                <li>• InfoSec-Jobs.com</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold">Professional Networks</h4>
              <ul className="space-y-2 text-sm">
                <li>• (ISC)² Community</li>
                <li>• ISACA Chapters</li>
                <li>• DEF CON Groups</li>
                <li>• 2600 Meetings</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="bg-cyber-blue/10 border border-cyber-blue/20 rounded-lg p-6">
        <div className="text-center space-y-3">
          <h3 className="text-lg font-semibold text-cyber-blue">
            Continue Your Cybersecurity Journey
          </h3>
          <p className="text-muted-foreground">
            This virtual lab is just the beginning. Keep learning, stay curious, 
            and always prioritize ethical practices in your cybersecurity endeavors.
          </p>
          <div className="flex justify-center gap-2">
            <Badge variant="outline" className="border-cyber-green text-cyber-green">
              Keep Learning
            </Badge>
            <Badge variant="outline" className="border-cyber-blue text-cyber-blue">
              Stay Ethical
            </Badge>
            <Badge variant="outline" className="border-warning text-warning">
              Practice Safely
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
};