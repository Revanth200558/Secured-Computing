// Quiz JavaScript for CyberGuard Lab
// Handles quiz navigation, timer, and progress tracking

// Quiz state
let quizState = {
    currentQuestion: 0,
    totalQuestions: 0,
    answers: {},
    timeRemaining: 600, // 10 minutes in seconds
    timerInterval: null,
    startTime: null,
    questionCompleted: []
};

// Initialize quiz when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeQuiz();
    startTimer();
    updateNavigationButtons();
    updateQuestionIndicators();
});

function initializeQuiz() {
    // Get total number of questions
    const questionCards = document.querySelectorAll('.question-card');
    quizState.totalQuestions = questionCards.length;
    quizState.questionCompleted = new Array(quizState.totalQuestions).fill(false);
    quizState.startTime = new Date();
    
    // Initialize progress
    updateProgress();
    
    // Add event listeners to radio buttons
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', function() {
            handleAnswerChange(this);
        });
    });
    
    // Add click handlers to question indicators
    document.querySelectorAll('.question-indicator').forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            goToQuestion(index);
        });
    });
    
    console.log(`Quiz initialized with ${quizState.totalQuestions} questions`);
}

function startTimer() {
    // Initialize timer display
    updateTimerDisplay();
    
    // Start countdown
    quizState.timerInterval = setInterval(() => {
        quizState.timeRemaining--;
        updateTimerDisplay();
        
        // Warning at 2 minutes
        if (quizState.timeRemaining === 120) {
            showWarning('2 minutes remaining!', 'warning');
        }
        
        // Warning at 30 seconds
        if (quizState.timeRemaining === 30) {
            showWarning('30 seconds remaining!', 'danger');
        }
        
        // Time's up
        if (quizState.timeRemaining <= 0) {
            timeUp();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerElement = document.getElementById('timer');
    if (timerElement) {
        const minutes = Math.floor(quizState.timeRemaining / 60);
        const seconds = quizState.timeRemaining % 60;
        timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        // Change color based on time remaining
        const timerContainer = timerElement.closest('.quiz-timer');
        if (quizState.timeRemaining <= 30) {
            timerContainer.style.backgroundColor = '#dc3545'; // Red
        } else if (quizState.timeRemaining <= 120) {
            timerContainer.style.backgroundColor = '#ffc107'; // Yellow
        } else {
            timerContainer.style.backgroundColor = '#fd7e14'; // Orange
        }
    }
}

function timeUp() {
    clearInterval(quizState.timerInterval);
    showWarning('Time\'s up! Submitting quiz automatically...', 'danger');
    
    setTimeout(() => {
        document.getElementById('quiz-form').submit();
    }, 2000);
}

function handleAnswerChange(radioButton) {
    const questionIndex = parseInt(radioButton.name.split('_')[1]);
    quizState.answers[questionIndex] = radioButton.value;
    quizState.questionCompleted[questionIndex] = true;
    
    updateProgress();
    updateQuestionIndicators();
    updateNavigationButtons();
    
    console.log(`Answer recorded for question ${questionIndex + 1}: ${radioButton.value}`);
}

function updateProgress() {
    const completedQuestions = Object.keys(quizState.answers).length;
    const percentage = (completedQuestions / quizState.totalQuestions) * 100;
    
    const progressBar = document.getElementById('quiz-progress-bar');
    const currentQuestionSpan = document.getElementById('current-question');
    
    if (progressBar) {
        progressBar.style.width = `${percentage}%`;
        progressBar.setAttribute('aria-valuenow', percentage);
    }
    
    if (currentQuestionSpan) {
        currentQuestionSpan.textContent = quizState.currentQuestion + 1;
    }
}

function updateQuestionIndicators() {
    document.querySelectorAll('.question-indicator').forEach((indicator, index) => {
        indicator.classList.remove('active', 'completed');
        
        if (index === quizState.currentQuestion) {
            indicator.classList.add('active');
        } else if (quizState.questionCompleted[index]) {
            indicator.classList.add('completed');
        }
    });
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    // Previous button
    if (prevBtn) {
        if (quizState.currentQuestion > 0) {
            prevBtn.style.display = 'inline-block';
        } else {
            prevBtn.style.display = 'none';
        }
    }
    
    // Next/Submit button
    if (quizState.currentQuestion < quizState.totalQuestions - 1) {
        if (nextBtn) nextBtn.style.display = 'inline-block';
        if (submitBtn) submitBtn.style.display = 'none';
    } else {
        if (nextBtn) nextBtn.style.display = 'none';
        if (submitBtn) submitBtn.style.display = 'inline-block';
    }
}

function nextQuestion() {
    if (quizState.currentQuestion < quizState.totalQuestions - 1) {
        goToQuestion(quizState.currentQuestion + 1);
    }
}

function previousQuestion() {
    if (quizState.currentQuestion > 0) {
        goToQuestion(quizState.currentQuestion - 1);
    }
}

function goToQuestion(questionIndex) {
    if (questionIndex < 0 || questionIndex >= quizState.totalQuestions) {
        return;
    }
    
    // Hide current question
    const currentCard = document.querySelector(`[data-question="${quizState.currentQuestion}"]`);
    if (currentCard) {
        currentCard.style.display = 'none';
    }
    
    // Show target question
    const targetCard = document.querySelector(`[data-question="${questionIndex}"]`);
    if (targetCard) {
        targetCard.style.display = 'block';
        
        // Smooth scroll to top
        targetCard.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    
    // Update state
    quizState.currentQuestion = questionIndex;
    
    // Update UI
    updateProgress();
    updateQuestionIndicators();
    updateNavigationButtons();
    
    console.log(`Navigated to question ${questionIndex + 1}`);
}

function toggleHint(questionIndex) {
    const hint = document.getElementById(`hint-${questionIndex}`);
    const button = hint.previousElementSibling;
    
    if (hint.style.display === 'none' || !hint.style.display) {
        hint.style.display = 'block';
        button.innerHTML = '<i class="fas fa-lightbulb me-1"></i>Hide Hint';
        button.classList.remove('btn-outline-info');
        button.classList.add('btn-info');
    } else {
        hint.style.display = 'none';
        button.innerHTML = '<i class="fas fa-lightbulb me-1"></i>Show Hint';
        button.classList.remove('btn-info');
        button.classList.add('btn-outline-info');
    }
}

function showWarning(message, type = 'warning') {
    // Create warning notification
    const warning = document.createElement('div');
    warning.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    warning.style.cssText = `
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 10000;
        min-width: 300px;
        text-align: center;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    `;
    
    warning.innerHTML = `
        <i class="fas fa-exclamation-triangle me-2"></i>
        <strong>${message}</strong>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(warning);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (warning.parentElement) {
            warning.remove();
        }
    }, 5000);
}

// Validate quiz before submission
function validateQuiz() {
    const unansweredQuestions = [];
    
    for (let i = 0; i < quizState.totalQuestions; i++) {
        if (!quizState.questionCompleted[i]) {
            unansweredQuestions.push(i + 1);
        }
    }
    
    if (unansweredQuestions.length > 0) {
        const message = `You have ${unansweredQuestions.length} unanswered question(s): ${unansweredQuestions.join(', ')}. Submit anyway?`;
        return confirm(message);
    }
    
    return true;
}

// Add form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const quizForm = document.getElementById('quiz-form');
    if (quizForm) {
        quizForm.addEventListener('submit', function(e) {
            if (!validateQuiz()) {
                e.preventDefault();
                return false;
            }
            
            // Clear timer
            if (quizState.timerInterval) {
                clearInterval(quizState.timerInterval);
            }
            
            // Calculate time taken
            const timeTaken = Math.floor((new Date() - quizState.startTime) / 1000);
            const minutes = Math.floor(timeTaken / 60);
            const seconds = timeTaken % 60;
            
            console.log(`Quiz completed in ${minutes}:${seconds.toString().padStart(2, '0')}`);
            
            // Show loading
            const submitBtn = document.getElementById('submit-btn');
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Submitting...';
                submitBtn.disabled = true;
            }
        });
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Prevent shortcuts during form submission
    if (document.querySelector('#submit-btn:disabled')) {
        return;
    }
    
    // Previous question: Ctrl + Left Arrow
    if (e.ctrlKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        previousQuestion();
    }
    
    // Next question: Ctrl + Right Arrow
    if (e.ctrlKey && e.key === 'ArrowRight') {
        e.preventDefault();
        nextQuestion();
    }
    
    // Submit quiz: Ctrl + Enter
    if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        if (quizState.currentQuestion === quizState.totalQuestions - 1) {
            document.getElementById('quiz-form').submit();
        }
    }
    
    // Number keys to select answers (1-4)
    if (e.key >= '1' && e.key <= '4') {
        const questionIndex = quizState.currentQuestion;
        const radioButtons = document.querySelectorAll(`input[name="question_${questionIndex}"]`);
        const answerIndex = parseInt(e.key) - 1;
        
        if (radioButtons[answerIndex]) {
            radioButtons[answerIndex].checked = true;
            radioButtons[answerIndex].dispatchEvent(new Event('change'));
        }
    }
});

// Auto-save functionality (using localStorage)
function autoSave() {
    const saveData = {
        currentQuestion: quizState.currentQuestion,
        answers: quizState.answers,
        timeRemaining: quizState.timeRemaining,
        startTime: quizState.startTime,
        questionCompleted: quizState.questionCompleted
    };
    
    localStorage.setItem('cyberguard-quiz-autosave', JSON.stringify(saveData));
}

function loadAutoSave() {
    const savedData = localStorage.getItem('cyberguard-quiz-autosave');
    if (savedData) {
        try {
            const data = JSON.parse(savedData);
            
            // Only restore if the quiz was started recently (within 2 hours)
            const timeSinceStart = new Date() - new Date(data.startTime);
            if (timeSinceStart < 2 * 60 * 60 * 1000) { // 2 hours
                if (confirm('You have a saved quiz in progress. Do you want to continue where you left off?')) {
                    quizState.currentQuestion = data.currentQuestion;
                    quizState.answers = data.answers;
                    quizState.timeRemaining = data.timeRemaining;
                    quizState.startTime = new Date(data.startTime);
                    quizState.questionCompleted = data.questionCompleted;
                    
                    // Restore answers in the form
                    Object.keys(data.answers).forEach(questionIndex => {
                        const radioButton = document.querySelector(`input[name="question_${questionIndex}"][value="${data.answers[questionIndex]}"]`);
                        if (radioButton) {
                            radioButton.checked = true;
                        }
                    });
                    
                    // Navigate to saved question
                    goToQuestion(data.currentQuestion);
                    
                    return true;
                }
            }
        } catch (e) {
            console.error('Error loading auto-save data:', e);
        }
    }
    
    // Clear old save data
    localStorage.removeItem('cyberguard-quiz-autosave');
    return false;
}

// Auto-save every 30 seconds
setInterval(autoSave, 30000);

// Clear auto-save on successful submission
window.addEventListener('beforeunload', function() {
    if (quizState.timeRemaining <= 0 || document.querySelector('#submit-btn:disabled')) {
        localStorage.removeItem('cyberguard-quiz-autosave');
    }
});

// Try to load auto-save on page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        if (!loadAutoSave()) {
            // If no auto-save loaded, show first question
            goToQuestion(0);
        }
    }, 500);
});

// Export functions for external use
window.nextQuestion = nextQuestion;
window.previousQuestion = previousQuestion;
window.toggleHint = toggleHint;
window.goToQuestion = goToQuestion;
