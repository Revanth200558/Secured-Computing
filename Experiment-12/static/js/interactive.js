// Interactive features for student engagement
document.addEventListener('DOMContentLoaded', function() {
    
    // Create floating particles background
    createParticleBackground();
    
    // Add click sound effects
    addSoundEffects();
    
    // Add achievement notifications
    addAchievementSystem();
    
    // Add progress animations
    addProgressAnimations();
    
    // Add hover effects for cards
    addCardHoverEffects();
    
    // Add typing effect for titles
    addTypingEffect();
    
    // Add confetti for achievements
    setupConfetti();
});

function createParticleBackground() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-bg';
    document.body.appendChild(particleContainer);
    
    // Create floating security icons
    const securityIcons = ['🔒', '🛡️', '🔐', '⚡', '💻', '🔍', '🚨'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createFloatingIcon(particleContainer, securityIcons);
        }, i * 2000);
    }
    
    // Repeat particle creation
    setInterval(() => {
        createFloatingIcon(particleContainer, securityIcons);
    }, 3000);
}

function createFloatingIcon(container, icons) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.fontSize = '20px';
    particle.style.opacity = '0.3';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '-1';
    particle.style.left = Math.random() * window.innerWidth + 'px';
    particle.style.top = window.innerHeight + 'px';
    particle.textContent = icons[Math.floor(Math.random() * icons.length)];
    
    container.appendChild(particle);
    
    // Animate upward
    const animation = particle.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 0.3 },
        { transform: `translateY(-${window.innerHeight + 100}px) rotate(360deg)`, opacity: 0 }
    ], {
        duration: 8000 + Math.random() * 4000,
        easing: 'linear'
    });
    
    animation.onfinish = () => {
        container.removeChild(particle);
    };
}

function addSoundEffects() {
    // Create audio context for button clicks
    let audioContext;
    
    document.querySelectorAll('button, .btn, .nav-link').forEach(element => {
        element.addEventListener('click', () => {
            playClickSound();
            addRippleEffect(element);
        });
    });
    
    function playClickSound() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }
}

function addRippleEffect(element) {
    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.6)';
    ripple.style.pointerEvents = 'none';
    ripple.style.width = '0';
    ripple.style.height = '0';
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    const size = Math.max(element.offsetWidth, element.offsetHeight);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.transform = 'translate(-50%, -50%)';
    
    ripple.animate([
        { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
        { transform: 'translate(-50%, -50%) scale(2)', opacity: 0 }
    ], {
        duration: 600,
        easing: 'ease-out'
    }).onfinish = () => {
        ripple.remove();
    };
}

function addAchievementSystem() {
    // Track user actions for achievements
    let actionsCount = {
        clicks: 0,
        pageViews: 0,
        timeSpent: 0
    };
    
    // Track clicks
    document.addEventListener('click', () => {
        actionsCount.clicks++;
        checkAchievements();
    });
    
    // Track time spent
    let startTime = Date.now();
    setInterval(() => {
        actionsCount.timeSpent = Math.floor((Date.now() - startTime) / 1000);
        checkAchievements();
    }, 1000);
    
    function checkAchievements() {
        if (actionsCount.clicks === 10) {
            showAchievement('Clicker', 'You\'ve clicked 10 times!', '🖱️');
        }
        if (actionsCount.timeSpent === 60) {
            showAchievement('Explorer', 'You\'ve spent 1 minute learning!', '⏰');
        }
        if (actionsCount.timeSpent === 300) {
            showAchievement('Dedicated Student', 'You\'ve spent 5 minutes learning!', '📚');
        }
    }
}

function showAchievement(title, description, icon) {
    const achievement = document.createElement('div');
    achievement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        max-width: 300px;
        transform: translateX(350px);
        transition: transform 0.3s ease;
    `;
    
    achievement.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 2rem;">${icon}</span>
            <div>
                <strong>${title}</strong>
                <div style="font-size: 0.9rem; opacity: 0.9;">${description}</div>
            </div>
        </div>
    `;
    
    document.body.appendChild(achievement);
    
    // Trigger confetti
    triggerConfetti();
    
    // Slide in
    setTimeout(() => {
        achievement.style.transform = 'translateX(0)';
    }, 100);
    
    // Slide out after 3 seconds
    setTimeout(() => {
        achievement.style.transform = 'translateX(350px)';
        setTimeout(() => {
            document.body.removeChild(achievement);
        }, 300);
    }, 3000);
}

function addProgressAnimations() {
    // Animate progress bars when they come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.progress-bar');
                progressBars.forEach(bar => {
                    const width = bar.getAttribute('aria-valuenow') + '%';
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.transition = 'width 1.5s ease-in-out';
                        bar.style.width = width;
                    }, 200);
                });
            }
        });
    });
    
    document.querySelectorAll('.progress').forEach(progress => {
        observer.observe(progress);
    });
}

function addCardHoverEffects() {
    document.querySelectorAll('.interactive-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add sparkle effect
            createSparkles(card);
        });
        
        card.addEventListener('mouseleave', () => {
            // Remove sparkles
            card.querySelectorAll('.sparkle').forEach(sparkle => {
                sparkle.remove();
            });
        });
    });
}

function createSparkles(element) {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: white;
                border-radius: 50%;
                pointer-events: none;
                left: ${Math.random() * element.offsetWidth}px;
                top: ${Math.random() * element.offsetHeight}px;
                animation: sparkle 1s ease-out forwards;
            `;
            
            element.style.position = 'relative';
            element.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.remove();
                }
            }, 1000);
        }, i * 100);
    }
}

function addTypingEffect() {
    const titles = document.querySelectorAll('h1, .display-4');
    titles.forEach(title => {
        const text = title.textContent;
        title.textContent = '';
        title.style.borderRight = '2px solid';
        title.style.animation = 'blink 1s infinite';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            title.textContent += text[i];
            i++;
            if (i >= text.length) {
                clearInterval(typeInterval);
                title.style.borderRight = 'none';
                title.style.animation = 'none';
            }
        }, 100);
    });
}

function setupConfetti() {
    // Add CSS for confetti animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkle {
            0% { opacity: 1; transform: scale(0) rotate(0deg); }
            50% { opacity: 1; transform: scale(1) rotate(180deg); }
            100% { opacity: 0; transform: scale(0) rotate(360deg); }
        }
        
        @keyframes blink {
            0%, 50% { border-color: transparent; }
            51%, 100% { border-color: currentColor; }
        }
        
        .confetti-piece {
            position: fixed;
            width: 8px;
            height: 8px;
            z-index: 9998;
            pointer-events: none;
        }
    `;
    document.head.appendChild(style);
}

function triggerConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            
            document.body.appendChild(confetti);
            
            confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight + 100}px) rotate(720deg)`, opacity: 0 }
            ], {
                duration: 3000 + Math.random() * 2000,
                easing: 'ease-out'
            }).onfinish = () => {
                confetti.remove();
            };
        }, i * 50);
    }
}

// Add motivational quotes that appear randomly
const motivationalQuotes = [
    "🔐 Security is not a product, but a process!",
    "🛡️ Every expert was once a beginner!",
    "🚀 Keep learning, keep growing!",
    "💪 You're becoming a cybersecurity expert!",
    "🎯 Practice makes perfect in security!"
];

setInterval(() => {
    if (Math.random() < 0.1) { // 10% chance every interval
        const quote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
        showMotivationalMessage(quote);
    }
}, 30000); // Check every 30 seconds

function showMotivationalMessage(message) {
    const msgElement = document.createElement('div');
    msgElement.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 10px 15px;
        border-radius: 20px;
        font-size: 0.9rem;
        z-index: 9999;
        transform: translateY(100px);
        transition: transform 0.3s ease;
    `;
    
    msgElement.textContent = message;
    document.body.appendChild(msgElement);
    
    setTimeout(() => {
        msgElement.style.transform = 'translateY(0)';
    }, 100);
    
    setTimeout(() => {
        msgElement.style.transform = 'translateY(100px)';
        setTimeout(() => {
            msgElement.remove();
        }, 300);
    }, 4000);
}