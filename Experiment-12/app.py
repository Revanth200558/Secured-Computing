import os
import json
import logging
import random
import time
from datetime import datetime, timedelta
from flask import Flask, render_template, request, redirect, url_for, session, jsonify

# Configure logging for debugging
logging.basicConfig(level=logging.DEBUG)

app = Flask(__name__)
app.secret_key = os.environ.get("SESSION_SECRET", "cyberguard-lab-secret-key-2025")

def load_quiz_questions():
    """Load quiz questions from JSON file"""
    try:
        with open('data/questions.json', 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        logging.error("Quiz questions file not found")
        return {"questions": []}

@app.route('/')
def index():
    """Home page with introduction and animated welcome"""
    # Initialize user progress if not exists
    if 'user_stats' not in session:
        session['user_stats'] = {
            'experiments_completed': 0,
            'simulations_run': 0,
            'quizzes_taken': 0,
            'total_score': 0,
            'achievements': [],
            'current_streak': 0,
            'last_visit': datetime.now().isoformat()
        }
    
    # Check for returning user
    stats = session['user_stats']
    returning_user = stats.get('experiments_completed', 0) > 0
    
    return render_template('index.html', user_stats=stats, returning_user=returning_user)

@app.route('/experiment')
def experiment():
    """Step-by-step animated explanation of the experiment"""
    # Initialize progress if not exists
    if 'experiment_progress' not in session:
        session['experiment_progress'] = 1
    
    current_step = request.args.get('step', session.get('experiment_progress', 1), type=int)
    if current_step < 1:
        current_step = 1
    elif current_step > 5:
        current_step = 5
    
    session['experiment_progress'] = current_step
    
    return render_template('experiment.html', current_step=current_step)

@app.route('/experiment/next')
def experiment_next():
    """Move to next experiment step"""
    current_step = session.get('experiment_progress', 1)
    if current_step < 5:
        session['experiment_progress'] = current_step + 1
    return redirect(url_for('experiment'))

@app.route('/experiment/prev')
def experiment_prev():
    """Move to previous experiment step"""
    current_step = session.get('experiment_progress', 1)
    if current_step > 1:
        session['experiment_progress'] = current_step - 1
    return redirect(url_for('experiment'))

@app.route('/simulation')
def simulation():
    """Simulated terminal for rkhunter and GUI for GMER"""
    # Track simulation access
    if 'user_stats' in session:
        session['user_stats']['simulations_run'] += 1
        session.modified = True
    
    return render_template('simulation.html')

@app.route('/quiz')
def quiz():
    """5-question MCQ quiz based on the experiment"""
    questions_data = load_quiz_questions()
    questions = questions_data.get('questions', [])
    
    # Initialize quiz session
    if 'quiz_started' not in session:
        session['quiz_started'] = True
        session['quiz_answers'] = {}
        session['quiz_score'] = 0
    
    return render_template('quiz.html', questions=questions)

@app.route('/quiz/submit', methods=['POST'])
def quiz_submit():
    """Process quiz submission and calculate score"""
    questions_data = load_quiz_questions()
    questions = questions_data.get('questions', [])
    
    user_answers = {}
    score = 0
    total_questions = len(questions)
    
    # Process each answer
    for i, question in enumerate(questions):
        answer_key = f'question_{i}'
        user_answer = request.form.get(answer_key)
        user_answers[answer_key] = user_answer
        
        if user_answer and user_answer == question['correct_answer']:
            score += 1
    
    # Store results in session
    session['quiz_answers'] = user_answers
    session['quiz_score'] = score
    session['quiz_total'] = total_questions
    session['quiz_completed'] = True
    
    # Check for achievements
    achievements = check_achievements(score, total_questions)
    if achievements and 'user_stats' in session:
        session['user_stats']['achievements'].extend(achievements)
        session.modified = True
    
    return redirect(url_for('result'))

@app.route('/result')
def result():
    """Quiz results and experiment completion summary"""
    if 'quiz_completed' not in session:
        return redirect(url_for('quiz'))
    
    score = session.get('quiz_score', 0)
    total = session.get('quiz_total', 5)
    percentage = (score / total * 100) if total > 0 else 0
    
    # Determine performance level
    if percentage >= 80:
        performance = "Excellent"
        badge_class = "success"
    elif percentage >= 60:
        performance = "Good"
        badge_class = "primary"
    elif percentage >= 40:
        performance = "Fair"
        badge_class = "warning"
    else:
        performance = "Needs Improvement"
        badge_class = "danger"
    
    return render_template('result.html', 
                         score=score, 
                         total=total, 
                         percentage=round(percentage, 1),
                         performance=performance,
                         badge_class=badge_class)

def check_achievements(score, total):
    """Check if user earned any achievements"""
    achievements = []
    percentage = (score / total * 100) if total > 0 else 0
    
    if percentage == 100:
        achievements.append({
            'name': 'Perfect Score',
            'description': 'Answered all questions correctly!',
            'icon': 'fas fa-trophy',
            'color': 'gold'
        })
    elif percentage >= 80:
        achievements.append({
            'name': 'Security Expert',
            'description': 'Scored 80% or higher!',
            'icon': 'fas fa-shield-alt',
            'color': 'success'
        })
    
    if score >= 3:
        achievements.append({
            'name': 'Rootkit Hunter',
            'description': 'Demonstrated solid rootkit knowledge',
            'icon': 'fas fa-search',
            'color': 'primary'
        })
    
    return achievements

@app.route('/achievements')
def achievements():
    """Display user achievements"""
    user_stats = session.get('user_stats', {})
    all_achievements = [
        {
            'name': 'First Steps',
            'description': 'Completed your first experiment step',
            'icon': 'fas fa-baby',
            'color': 'info'
        },
        {
            'name': 'Simulation Master',
            'description': 'Ran 5 security simulations',
            'icon': 'fas fa-terminal',
            'color': 'warning'
        },
        {
            'name': 'Quiz Champion',
            'description': 'Took 3 quizzes',
            'icon': 'fas fa-graduation-cap',
            'color': 'success'
        },
        {
            'name': 'Perfect Score',
            'description': 'Answered all questions correctly!',
            'icon': 'fas fa-trophy',
            'color': 'gold'
        },
        {
            'name': 'Security Expert',
            'description': 'Scored 80% or higher!',
            'icon': 'fas fa-shield-alt',
            'color': 'success'
        },
        {
            'name': 'Rootkit Hunter',
            'description': 'Demonstrated solid rootkit knowledge',
            'icon': 'fas fa-search',
            'color': 'primary'
        }
    ]
    
    earned_achievements = user_stats.get('achievements', [])
    return render_template('achievements.html', 
                         achievements=all_achievements, 
                         earned=earned_achievements,
                         user_stats=user_stats)

@app.route('/leaderboard')
def leaderboard():
    """Display mock leaderboard for motivation"""
    # Generate mock leaderboard data for motivation
    mock_scores = [
        {'name': 'Alex Chen', 'score': 95, 'time': '8:32', 'badge': 'Expert'},
        {'name': 'Sarah Johnson', 'score': 92, 'time': '7:45', 'badge': 'Pro'},
        {'name': 'Mike Rodriguez', 'score': 88, 'time': '9:12', 'badge': 'Advanced'},
        {'name': 'Emma Wilson', 'score': 85, 'time': '6:58', 'badge': 'Skilled'},
        {'name': 'David Kim', 'score': 82, 'time': '8:15', 'badge': 'Good'},
    ]
    
    user_score = session.get('quiz_score', 0)
    user_total = session.get('quiz_total', 5)
    user_percentage = (user_score / user_total * 100) if user_total > 0 else 0
    
    return render_template('leaderboard.html', 
                         leaderboard=mock_scores, 
                         user_score=user_percentage)

@app.route('/progress')
def progress():
    """Display user progress dashboard"""
    user_stats = session.get('user_stats', {})
    return render_template('progress.html', user_stats=user_stats)

@app.route('/cyber-terminal')
def cyber_terminal():
    """Interactive cybersecurity terminal game"""
    return render_template('cyber_terminal.html')

@app.route('/virtual-lab')
def virtual_lab():
    """3D Virtual Lab environment"""
    return render_template('virtual_lab.html')

@app.route('/study-groups')
def study_groups():
    """Collaborative study groups feature"""
    study_groups = [
        {
            'name': 'Rootkit Hunters',
            'members': 12,
            'activity': 'Analyzing malware samples',
            'level': 'Intermediate',
            'online': 8
        },
        {
            'name': 'Security Newbies',
            'members': 25,
            'activity': 'Basic concepts discussion',
            'level': 'Beginner',
            'online': 15
        },
        {
            'name': 'Advanced Defenders',
            'members': 8,
            'activity': 'Kernel-level analysis',
            'level': 'Expert',
            'online': 3
        }
    ]
    return render_template('study_groups.html', groups=study_groups)

@app.route('/mini-games')
def mini_games():
    """Collection of cybersecurity mini-games"""
    games = [
        {
            'name': 'Memory Scanner',
            'description': 'Match pairs of security terms',
            'difficulty': 'Easy',
            'time': '3-5 min',
            'icon': 'fas fa-brain'
        },
        {
            'name': 'Command Rush',
            'description': 'Type security commands as fast as possible',
            'difficulty': 'Medium',
            'time': '2-4 min',
            'icon': 'fas fa-keyboard'
        },
        {
            'name': 'Rootkit Hunter',
            'description': 'Find hidden processes in system logs',
            'difficulty': 'Hard',
            'time': '5-10 min',
            'icon': 'fas fa-search'
        },
        {
            'name': 'Hash Breaker',
            'description': 'Crack simple hashes using pattern recognition',
            'difficulty': 'Expert',
            'time': '10-15 min',
            'icon': 'fas fa-key'
        }
    ]
    return render_template('mini_games.html', games=games)

@app.route('/learning-path')
def learning_path():
    """Personalized learning path based on progress"""
    user_stats = session.get('user_stats', {})
    
    paths = [
        {
            'name': 'Security Fundamentals',
            'progress': min(100, (user_stats.get('experiments_completed', 0) / 5) * 100),
            'modules': [
                {'name': 'What are Rootkits?', 'completed': True, 'time': '15 min'},
                {'name': 'Types of Malware', 'completed': True, 'time': '20 min'},
                {'name': 'System Vulnerabilities', 'completed': False, 'time': '25 min'},
                {'name': 'Detection Methods', 'completed': False, 'time': '30 min'}
            ]
        },
        {
            'name': 'Practical Tools',
            'progress': min(100, (user_stats.get('simulations_run', 0) / 5) * 100),
            'modules': [
                {'name': 'rkhunter Installation', 'completed': False, 'time': '10 min'},
                {'name': 'Basic Scanning', 'completed': False, 'time': '20 min'},
                {'name': 'Advanced Options', 'completed': False, 'time': '30 min'},
                {'name': 'GMER Analysis', 'completed': False, 'time': '25 min'}
            ]
        }
    ]
    
    return render_template('learning_path.html', paths=paths)

@app.route('/api/challenge-answer', methods=['POST'])
def submit_challenge_answer():
    """Submit daily challenge answer"""
    data = request.get_json()
    challenge_id = data.get('challenge_id')
    selected_answer = data.get('answer')
    
    # Simple validation (in real app, would verify against database)
    correct_answers = {1: 1, 2: 1, 3: 2}  # Challenge ID: Correct answer index
    
    is_correct = correct_answers.get(challenge_id) == selected_answer
    
    if is_correct:
        if 'user_stats' not in session:
            session['user_stats'] = {}
        session['user_stats']['total_score'] = session['user_stats'].get('total_score', 0) + 50
        session.modified = True
    
    return jsonify({
        'correct': is_correct,
        'message': 'Correct! Great detective work!' if is_correct else 'Not quite right. Try again tomorrow!',
        'points_earned': 50 if is_correct else 0
    })

@app.route('/reset')
def reset_session():
    """Reset all session data"""
    session.clear()
    return redirect(url_for('index'))
    """Reset all session data"""
    session.clear()
    return redirect(url_for('index'))

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
