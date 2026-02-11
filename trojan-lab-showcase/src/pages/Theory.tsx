import { useState } from "react";
import { AlertTriangle, Shield, Users, Globe, Cpu, HardDrive, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import GlowCard from "@/components/UI/GlowCard";
import trojanThreat from "@/assets/trojan-threat.jpg";

const Theory = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const sections = [
    {
      id: "definition",
      title: "What is a Trojan Horse?",
      icon: AlertTriangle,
      color: "danger" as const,
      content: {
        description: "A Trojan horse is a type of malware that disguises itself as legitimate software to deceive users into installing it. Named after the famous Greek myth, these programs appear harmless but contain malicious code.",
        keyPoints: [
          "Disguises as legitimate software",
          "Requires user interaction to install",
          "Does not self-replicate like viruses",
          "Relies on social engineering"
        ]
      }
    },
    {
      id: "spreading",
      title: "How Trojans Spread",
      icon: Globe,
      color: "warning" as const,
      content: {
        description: "Trojans use various distribution methods to reach potential victims, primarily relying on human deception rather than automated propagation.",
        keyPoints: [
          "Email attachments with fake documents",
          "Fake software downloads",
          "Malicious websites and ads",
          "USB drives and removable media",
          "Social media links",
          "Peer-to-peer file sharing"
        ]
      }
    },
    {
      id: "examples",
      title: "Real-World Examples",
      icon: Eye,
      color: "danger" as const,
      content: {
        description: "Understanding real-world Trojan attacks helps identify patterns and improve defense strategies.",
        keyPoints: [
          "Zeus Banking Trojan - steals financial credentials",
          "Emotet - email-based malware distribution",
          "TrickBot - banking and credential theft",
          "RATs (Remote Access Trojans) - system control",
          "Ransomware droppers - deploy encryption malware"
        ]
      }
    },
    {
      id: "impact",
      title: "System Impact",
      icon: Cpu,
      color: "danger" as const,
      content: {
        description: "Trojans can severely impact system performance and compromise sensitive data through various attack vectors.",
        keyPoints: [
          "High CPU usage from malicious processes",
          "Excessive memory consumption",
          "Network bandwidth abuse",
          "Data theft and privacy breaches",
          "System instability and crashes",
          "Backdoor access for attackers"
        ]
      }
    }
  ];

  const preventionMethods = [
    { method: "Antivirus Software", description: "Real-time scanning and threat detection" },
    { method: "Regular Updates", description: "Keep OS and software patched" },
    { method: "Email Caution", description: "Verify suspicious attachments and links" },
    { method: "Download Safety", description: "Only use trusted software sources" },
    { method: "User Education", description: "Training on social engineering tactics" },
    { method: "Network Security", description: "Firewalls and intrusion detection" }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Shield className="h-12 w-12 text-primary animate-glow" />
            <AlertTriangle className="h-10 w-10 text-destructive animate-pulse-danger" />
          </div>
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">
            Trojan Malware Theory
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive understanding of Trojan horse malware, its mechanisms, and defense strategies
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-12">
          <GlowCard glowColor="danger" className="overflow-hidden">
            <img 
              src={trojanThreat} 
              alt="Trojan Malware Threat Visualization" 
              className="w-full h-64 object-cover"
            />
          </GlowCard>
        </div>

        {/* Main Content Sections */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {sections.map(({ id, title, icon: Icon, color, content }) => (
            <GlowCard 
              key={id}
              glowColor={color}
              className="animate-fade-in"
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Icon className="h-6 w-6" />
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{content.description}</p>
                <ul className="space-y-2">
                  {content.keyPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </GlowCard>
          ))}
        </div>

        {/* Attack Simulation Flow */}
        <div className="mb-12">
          <GlowCard glowColor="warning" className="p-6">
            <h3 className="text-2xl font-bold mb-6 text-center text-foreground">
              Trojan Attack Simulation Flow
            </h3>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { step: "1", title: "Distribution", desc: "Disguised as legitimate software" },
                { step: "2", title: "Installation", desc: "User unknowingly installs malware" },
                { step: "3", title: "Execution", desc: "Malicious payload activates" },
                { step: "4", title: "Impact", desc: "System compromise and data theft" }
              ].map(({ step, title, desc }) => (
                <div key={step} className="text-center p-4 bg-background/50 rounded-lg border border-border/50">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
                    {step}
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">{title}</h4>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
          </GlowCard>
        </div>

        {/* Prevention Methods */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
            Prevention & Defense Strategies
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {preventionMethods.map(({ method, description }) => (
              <GlowCard key={method} glowColor="success" className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Shield className="h-5 w-5 text-success" />
                  <h4 className="font-semibold text-foreground">{method}</h4>
                </div>
                <p className="text-sm text-muted-foreground">{description}</p>
              </GlowCard>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
            Frequently Asked Questions
          </h3>
          <GlowCard glowColor="primary" className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible>
              <AccordionItem value="difference">
                <AccordionTrigger className="text-left">
                  What's the difference between a Trojan and a virus?
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground">
                    While both are malware, viruses can self-replicate and spread automatically, 
                    whereas Trojans disguise themselves as legitimate software and require user 
                    interaction to install. Trojans don't replicate but often serve as delivery 
                    mechanisms for other malware.
                  </p>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="detection">
                <AccordionTrigger className="text-left">
                  How can I detect if my system is infected?
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground">
                    Common signs include unusual system slowness, unexpected pop-ups, high network 
                    activity, new unknown programs, changed browser settings, and suspicious file 
                    modifications. Regular antivirus scans help detect infections early.
                  </p>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="removal">
                <AccordionTrigger className="text-left">
                  What should I do if infected?
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground">
                    Immediately disconnect from the internet, run a full antivirus scan, 
                    use specialized malware removal tools, change all passwords, and consider 
                    professional help for critical systems. Always restore from clean backups 
                    when possible.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </GlowCard>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <GlowCard glowColor="primary" className="p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              Ready to Practice?
            </h3>
            <p className="text-muted-foreground mb-6">
              Now that you understand the theory, practice your skills in our safe virtual lab environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => window.location.href = "/lab"}
                className="bg-gradient-to-r from-primary to-accent hover:scale-105 transition-all duration-300"
              >
                Start Virtual Lab
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.location.href = "/quiz"}
                className="border-primary/50 hover:bg-primary/10"
              >
                Take Knowledge Quiz
              </Button>
            </div>
          </GlowCard>
        </div>
      </div>
    </div>
  );
};

export default Theory;