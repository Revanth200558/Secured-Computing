import { Shield, Github, ExternalLink } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm mt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-primary" />
            <div className="text-center md:text-left">
              <p className="text-sm font-medium text-foreground">CyberSecurity Education Lab</p>
              <p className="text-xs text-muted-foreground">EX.NO:11 - Trojan Malware Experiment</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Built for educational purposes</span>
            <div className="flex items-center gap-2">
              <ExternalLink className="h-4 w-4" />
              <span>Safe Virtual Environment</span>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-border/30 text-center text-xs text-muted-foreground">
          <p>⚠️ This lab is designed for educational purposes only. Never execute malware on production systems.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;