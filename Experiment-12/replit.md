# CyberGuard Lab - Rootkit Hunter Virtual Lab

## Overview

CyberGuard Lab is an educational Flask web application designed to teach students about rootkit detection and removal. The application provides an interactive learning environment where students can understand rootkits, learn about detection tools (rkhunter for Linux and GMER for Windows), practice with simulated terminals, and test their knowledge through quizzes. 

**Recent Enhancement (July 24, 2025)**: Added comprehensive gamification features including achievements system, leaderboard, progress tracking, interactive animations, particle effects, sound feedback, and motivational elements to significantly increase student engagement and learning retention.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: HTML5 with Bootstrap 5.3.0 for responsive design
- **Styling**: Custom CSS with CSS animations and Bootstrap components
- **JavaScript**: Vanilla JavaScript for interactive features including:
  - Quiz functionality with progress tracking
  - Terminal simulation for rkhunter commands
  - GMER GUI simulation
  - Smooth animations and user experience enhancements

### Backend Architecture
- **Framework**: Flask (Python web framework)
- **Session Management**: Flask sessions for tracking user progress
- **Data Storage**: JSON file-based storage for quiz questions
- **Logging**: Python logging module for debugging and monitoring

## Key Components

### Route Structure
1. **`/` (Home)**: Landing page with animated welcome, feature overview, and personalized user stats
2. **`/experiment`**: Step-by-step educational content with progress tracking (5 steps)
3. **`/simulation`**: Interactive terminal simulation for rkhunter and GMER tools
4. **`/quiz`**: Multiple-choice quiz system with JSON-based questions
5. **`/result`**: Quiz results and performance analysis
6. **`/achievements`**: Gamified achievement system with earned badges and progress stats
7. **`/leaderboard`**: Motivational leaderboard with mock student rankings
8. **`/progress`**: Comprehensive progress dashboard with visual analytics
9. **`/cyber-terminal`**: Interactive terminal game with typing challenges and real-time scoring
10. **`/mini-games`**: Collection of cybersecurity games including memory matching, command rush, rootkit hunting, and hash breaking
11. **`/virtual-lab`**: 3D virtual lab environment with interactive workstations and security tools
12. **`/learning-path`**: Personalized learning paths with skill assessment and module tracking
13. **`/study-groups`**: Collaborative study groups with live chat, scheduling, and peer interaction

### Educational Content Flow
- **Step 1**: Introduction to rootkits and their dangers
- **Step 2**: rkhunter overview (Linux) - installation, scanning, output interpretation
- **Step 3**: GMER overview (Windows) - download, scanning, detection
- **Step 4**: Reading results and malware removal procedures
- **Step 5**: Advanced concepts (SHA-1 hashes, hidden files, kernel modules)

### Interactive Features
- Progress tracking through experiment steps with visual progress circles
- Simulated terminal environment for rkhunter commands
- Mock GMER GUI interface
- Quiz system with hints and explanations
- Animated transitions and visual feedback
- **Gamification Elements**:
  - Achievement system with unlockable badges
  - Leaderboard for competitive motivation
  - Progress dashboard with detailed analytics
  - Particle background effects with floating security icons
  - Interactive card hover effects with sparkles
  - Sound feedback for button clicks
  - Confetti animations for achievements
  - Motivational quotes and notifications
  - Pulse animations and glow effects
  - Real-time user statistics tracking
- **Advanced Interactive Features**:
  - **Cyber Terminal Game**: Real-time command typing challenges with scoring, combos, and power-ups
  - **Mini-Games Collection**: Memory scanner, command rush, rootkit hunter, and hash breaker games
  - **3D Virtual Lab**: Immersive 3D environment with interactive workstations, security tools, and virtual assistant
  - **Learning Paths**: Personalized skill assessment with module progression and recommendations
  - **Study Groups**: Live chat rooms, collaborative sessions, peer interaction, and group achievements
  - **Daily Challenges**: Time-based security puzzles with rewards and streak tracking

## Data Flow

1. **User Journey**: Home → Experiment → Simulation → Quiz → Results
2. **Session Tracking**: Flask sessions store experiment progress and quiz state
3. **Quiz System**: Questions loaded from JSON file, answers processed and scored
4. **Simulation**: Client-side JavaScript simulates tool outputs without actual system calls

## External Dependencies

### Frontend Libraries
- **Bootstrap 5.3.0**: UI framework and responsive design
- **Font Awesome 6.4.0**: Icons and visual elements
- **Custom CSS/JS**: Application-specific styling and functionality
- **Interactive.js**: Advanced gamification features including particles, sounds, animations
- **Web Audio API**: For click sound effects and audio feedback

### Python Dependencies
- **Flask**: Web framework
- **Standard Library**: json, logging, os for core functionality

### Data Sources
- **Quiz Questions**: Stored in `data/questions.json` with structured format including questions, options, correct answers, hints, and explanations

## Deployment Strategy

### File Structure
```
CyberGuardLab/
├── app.py (main Flask application)
├── main.py (entry point)
├── templates/ (Jinja2 templates)
├── static/ (CSS, JS, assets)
├── data/ (JSON configuration files)
└── utils/ (utility scripts including cleanup)
```

### Environment Configuration
- Session secret configurable via `SESSION_SECRET` environment variable
- Development-friendly logging configuration
- Static file serving through Flask's built-in capabilities

### Security Considerations
- Session-based state management (no persistent user data)
- Simulated terminal prevents actual system command execution
- Educational content only - no real security tool integration

### Scalability Notes
- Stateless design allows for easy horizontal scaling
- JSON-based question storage allows for easy content updates
- Modular template structure supports easy feature additions

The application is designed as a safe, educational environment that simulates security tools without requiring actual system access or potentially dangerous operations.