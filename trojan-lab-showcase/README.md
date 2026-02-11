# 🛡️ CyberSecurity Lab - Trojan Malware Experiment (EX.NO:11)

An interactive, animated web interface for teaching cybersecurity students about Trojan malware through safe virtual simulations, comprehensive theory, and engaging quizzes.

## 🌟 Features

### 🏠 Home Page
- **Animated Landing**: Eye-catching hero section with typing effects and cybersecurity visuals
- **Quick Navigation**: Easy access to all learning modules
- **Educational Modal**: Interactive "What is a Trojan?" popup with detailed explanations
- **Sample Downloads**: Direct download of educational batch scripts

### 📖 Theory Section
- **Comprehensive Content**: Detailed explanations of Trojan malware concepts
- **Interactive Cards**: Animated information cards with glow effects
- **Real-World Examples**: Case studies of actual malware attacks
- **Prevention Strategies**: Best practices for cybersecurity defense
- **FAQ Section**: Common questions with expandable answers

### 🧪 Virtual Lab Simulation
- **Step-by-Step Guide**: 6 detailed phases of malware simulation
- **Visual Progress**: Interactive progress tracking and completion status
- **Safe Environment**: Virtual machine setup instructions
- **Code Examples**: Syntax-highlighted batch scripts with copy functionality
- **System Monitoring**: CPU and memory impact demonstration
- **Recovery Process**: Snapshot restoration techniques

### 🧠 Knowledge Quiz
- **8 Comprehensive Questions**: Multiple choice questions covering all lab topics
- **Instant Feedback**: Immediate scoring with detailed explanations
- **Visual Results**: Animated score display with performance analysis
- **Detailed Review**: Question-by-question breakdown with correct answers
- **Retry Option**: Multiple attempts to improve understanding

### 🎨 Design Features
- **Cybersecurity Theme**: Dark mode with blue, green, and red accent colors
- **Smooth Animations**: CSS and React-based transitions throughout
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Accessible UI**: High contrast and clear typography
- **Glow Effects**: Beautiful card animations with colored borders

## 🚀 Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom cybersecurity theme
- **UI Components**: shadcn/ui with custom variants
- **Routing**: React Router DOM
- **Build Tool**: Vite
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Header.tsx          # Navigation header
│   │   └── Footer.tsx          # Site footer
│   └── UI/
│       ├── AnimatedBackground.tsx  # Matrix-style background
│       ├── GlowCard.tsx           # Glowing card component
│       ├── TypingText.tsx         # Typewriter effect
│       └── CodeBlock.tsx          # Syntax highlighted code
├── pages/
│   ├── Home.tsx               # Landing page
│   ├── Theory.tsx             # Educational content
│   ├── Lab.tsx                # Virtual lab simulation
│   ├── Quiz.tsx               # Interactive quiz
│   └── NotFound.tsx           # 404 page
├── assets/
│   ├── cyber-hero.jpg         # Hero section image
│   ├── trojan-threat.jpg      # Malware visualization
│   ├── vm-setup.jpg           # Virtual machine setup
│   └── code-lab.jpg           # Code editor visualization
└── lib/
    └── utils.ts               # Utility functions
```

## 🛠️ Installation & Development

### Prerequisites
- Node.js 18+ and npm
- Modern web browser

### Setup
```bash
# Clone the repository
git clone <repository-url>
cd cybersecurity-lab

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deployment

### Netlify Deployment
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure redirects for SPA routing

### Manual Deployment
1. Run `npm run build`
2. Upload contents of `dist` folder to any static hosting service
3. Ensure proper routing configuration for single-page application

## 📚 Educational Objectives

### Learning Outcomes
Students will be able to:
- **Understand** the nature and characteristics of Trojan malware
- **Identify** common distribution methods and attack vectors
- **Analyze** system impact through virtual simulations
- **Practice** safe malware analysis techniques
- **Apply** cybersecurity defense strategies

### Lab Simulation Steps
1. **VM Setup**: Configure isolated testing environment
2. **Script Creation**: Write educational batch file
3. **Execution**: Run malware simulation safely
4. **Impact Analysis**: Monitor system resource consumption
5. **Termination**: Stop malicious processes
6. **Recovery**: Restore system to clean state

### Assessment
- Interactive quiz with immediate feedback
- Progress tracking through lab steps
- Comprehensive theory review
- Practical hands-on experience

## ⚠️ Safety & Ethics

### Important Disclaimers
- **Educational Purpose Only**: This lab is designed purely for learning
- **Virtual Environment**: All malware simulations should be contained
- **No Real Harm**: Sample scripts are harmless educational demonstrations
- **Ethical Use**: Knowledge should be used for defensive purposes only

### Best Practices
- Always use virtual machines for malware analysis
- Never execute unknown code on production systems
- Maintain updated antivirus and security software
- Report suspicious activities to appropriate authorities

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add appropriate tests
5. Submit a pull request

## 📄 License

This project is designed for educational use in cybersecurity courses. Please ensure proper attribution when using or modifying the content.

## 🔗 Additional Resources

- [Virtual Machine Setup Guide](https://docs.oracle.com/en/virtualization/virtualbox/)
- [Malware Analysis Best Practices](https://www.sans.org/white-papers/)
- [Cybersecurity Education Resources](https://www.cybersecurity.org/education/)

---

**Built with ❤️ for cybersecurity education**

*Remember: Use this knowledge responsibly and ethically to make the digital world safer for everyone.*