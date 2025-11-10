// Quiz System
class QuizApp {
    constructor() {
        this.currentUnit = parseInt(localStorage.getItem('selectedUnit')) || 1;
        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        this.startTime = null;
        this.timerInterval = null;
        this.questionTimerInterval = null;
        this.selectedAnswer = null;
        this.quizConfig = {};
        this.questions = [];
        
        this.init();
    }

    init() {
        this.initializeQuestions();
        this.loadQuizStats();
        this.setupEventListeners();
    }

    initializeQuestions() {
        this.questionBank = {
            1: [ // Family Life
                {
                    type: 'vocabulary',
                    difficulty: 'easy',
                    question: 'What does "generation gap" mean?',
                    options: [
                        'The space between family members',
                        'Differences in opinions between younger and older people',
                        'The distance between generations in a family tree',
                        'A break in family relationships'
                    ],
                    correct: 1,
                    explanation: 'Generation gap refers to differences in opinions, values, and behaviors between younger and older generations.',
                    hint: 'Think about differences in thinking between parents and children.'
                },
                {
                    type: 'vocabulary',
                    difficulty: 'medium',
                    question: 'Which word best describes a family with parents and children only?',
                    options: ['Extended family', 'Nuclear family', 'Joint family', 'Blended family'],
                    correct: 1,
                    explanation: 'A nuclear family consists of parents and their children only, without extended family members.',
                    hint: 'This is the most basic family structure in modern societies.'
                },
                {
                    type: 'grammar',
                    difficulty: 'easy',
                    question: 'Choose the correct form: "My family ___ dinner together every Sunday."',
                    options: ['have', 'has', 'having', 'to have'],
                    correct: 0,
                    explanation: 'With collective nouns like "family," we can use either singular or plural verbs depending on context. Here, it emphasizes individual members.',
                    hint: 'Think of the family as individual members acting together.'
                },
                {
                    type: 'grammar',
                    difficulty: 'medium',
                    question: 'Which sentence uses the present perfect tense correctly?',
                    options: [
                        'I have lived here for five years.',
                        'I live here for five years.',
                        'I am living here for five years.',
                        'I lived here for five years.'
                    ],
                    correct: 0,
                    explanation: 'Present perfect tense (have/has + past participle) is used for actions that started in the past and continue to the present.',
                    hint: 'This tense connects past actions to the present.'
                },
                {
                    type: 'reading',
                    difficulty: 'medium',
                    question: 'What is the main idea of a passage about modern family structures?',
                    options: [
                        'All families should be traditional nuclear families',
                        'Family structures have become more diverse and inclusive',
                        'Technology is destroying family relationships',
                        'Extended families are better than nuclear families'
                    ],
                    correct: 1,
                    explanation: 'Modern family structures have evolved to include various forms beyond traditional nuclear families.',
                    hint: 'Think about how families have changed in recent decades.'
                },
                {
                    type: 'listening',
                    difficulty: 'hard',
                    question: 'In a conversation about family planning, what might indicate compromise?',
                    options: [
                        'Strong disagreement',
                        'Finding middle ground solutions',
                        'Avoiding the topic',
                        'Insisting on one opinion'
                    ],
                    correct: 1,
                    explanation: 'Compromise in family discussions involves finding solutions that partially satisfy both parties.',
                    hint: 'Look for phrases like "maybe we could" or "what if we try."'
                }
            ],
            2: [ // Environment
                {
                    type: 'vocabulary',
                    difficulty: 'easy',
                    question: 'What does "sustainable" mean in environmental context?',
                    options: [
                        'Expensive and luxurious',
                        'Able to continue without harming the environment',
                        'Temporary and short-term',
                        'Difficult to achieve'
                    ],
                    correct: 1,
                    explanation: 'Sustainable refers to practices that can continue long-term without depleting resources or causing environmental harm.',
                    hint: 'Think about practices that can continue forever.'
                },
                {
                    type: 'vocabulary',
                    difficulty: 'medium',
                    question: 'What is "biodiversity"?',
                    options: [
                        'The study of biology',
                        'Variety of plant and animal life in a particular habitat',
                        'The ability of species to survive',
                        'Environmental protection laws'
                    ],
                    correct: 1,
                    explanation: 'Biodiversity refers to the variety of life forms within a specific ecosystem or on Earth as a whole.',
                    hint: 'Bio- means life, diversity means variety.'
                },
                {
                    type: 'grammar',
                    difficulty: 'medium',
                    question: 'Choose the correct form: "If we ___ more trees, the air would be cleaner."',
                    options: ['plant', 'planted', 'had planted', 'would plant'],
                    correct: 1,
                    explanation: 'This is a second conditional sentence, using past simple in the if-clause for hypothetical situations.',
                    hint: 'This describes an imaginary situation and its result.'
                },
                {
                    type: 'reading',
                    difficulty: 'hard',
                    question: 'What would be the author\'s likely attitude toward renewable energy?',
                    options: ['Strongly opposed', 'Neutral and objective', 'Supportive and encouraging', 'Skeptical about its effectiveness'],
                    correct: 2,
                    explanation: 'Authors writing about environmental topics typically support renewable energy solutions.',
                    hint: 'Consider the general tone of environmental articles.'
                },
                {
                    type: 'listening',
                    difficulty: 'medium',
                    question: 'What might speakers emphasize when discussing recycling programs?',
                    options: [
                        'The cost and inconvenience',
                        'The benefits and practical steps',
                        'The complexity of the process',
                        'The lack of effectiveness'
                    ],
                    correct: 1,
                    explanation: 'Discussions about environmental programs typically focus on benefits and how to participate effectively.',
                    hint: 'Think about how people promote positive environmental actions.'
                }
            ],
            // Add more units as needed...
        };
    }

    startQuiz() {
        // Get quiz configuration
        this.quizConfig = {
            unit: parseInt(document.getElementById('unit-select').value),
            questionType: document.getElementById('question-type').value,
            difficulty: document.getElementById('difficulty-level').value,
            questionCount: parseInt(document.getElementById('question-count').value),
            timeLimit: parseInt(document.getElementById('time-limit').value)
        };

        // Generate questions based on configuration
        this.generateQuestions();
        
        // Hide config, show quiz interface
        document.getElementById('quiz-config').classList.add('hidden');
        document.getElementById('quiz-interface').classList.remove('hidden');

        // Initialize quiz
        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        this.selectedAnswer = null;
        this.startTime = Date.now();

        // Start timer if time limit is set
        if (this.quizConfig.timeLimit > 0) {
            this.startTimer();
        }

        // Display first question
        this.displayCurrentQuestion();
        this.updateQuizHeader();
    }

    generateQuestions() {
        let availableQuestions = [];

        // Get questions from selected unit(s)
        if (this.quizConfig.unit === 0) {
            // All units
            Object.keys(this.questionBank).forEach(unit => {
                availableQuestions = availableQuestions.concat(this.questionBank[unit]);
            });
        } else {
            // Specific unit
            availableQuestions = this.questionBank[this.quizConfig.unit] || [];
        }

        // Filter by question type
        if (this.quizConfig.questionType !== 'all') {
            availableQuestions = availableQuestions.filter(q => q.type === this.quizConfig.questionType);
        }

        // Filter by difficulty
        if (this.quizConfig.difficulty !== 'all') {
            availableQuestions = availableQuestions.filter(q => q.difficulty === this.quizConfig.difficulty);
        }

        // Shuffle and select questions
        this.questions = this.shuffleArray(availableQuestions).slice(0, this.quizConfig.questionCount);
        
        // If not enough questions, add from other categories
        if (this.questions.length < this.quizConfig.questionCount) {
            const remaining = this.quizConfig.questionCount - this.questions.length;
            const allQuestions = [];
            Object.keys(this.questionBank).forEach(unit => {
                allQuestions.push(...this.questionBank[unit]);
            });
            
            const additionalQuestions = this.shuffleArray(allQuestions)
                .filter(q => !this.questions.includes(q))
                .slice(0, remaining);
            
            this.questions = this.questions.concat(additionalQuestions);
        }
    }

    displayCurrentQuestion() {
        const question = this.questions[this.currentQuestion];
        if (!question) {
            this.completeQuiz();
            return;
        }

        // Update question info
        document.getElementById('question-number').textContent = this.currentQuestion + 1;
        document.getElementById('question-content').textContent = question.question;
        document.getElementById('difficulty-badge').textContent = question.difficulty;
        document.getElementById('difficulty-badge').className = `difficulty-badge difficulty-${question.difficulty}`;
        document.getElementById('question-type-badge').textContent = question.type;

        // Display options
        const optionsContainer = document.getElementById('question-options');
        optionsContainer.innerHTML = question.options.map((option, index) => `
            <div class="question-option p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 transition-colors" 
                 onclick="selectAnswer(${index})" data-option="${index}">
                <div class="flex items-center">
                    <div class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-4 font-semibold text-sm">
                        ${String.fromCharCode(65 + index)}
                    </div>
                    <span class="text-gray-800">${option}</span>
                </div>
            </div>
        `).join('');

        // Update navigation
        this.updateNavigation();
        this.updateQuestionNavigation();
        this.startQuestionTimer();

        // Clear previous selection
        this.selectedAnswer = null;
    }

    selectAnswer(optionIndex) {
        // Remove previous selections
        document.querySelectorAll('.question-option').forEach(option => {
            option.classList.remove('selected-answer');
        });

        // Highlight selected option
        const selectedOption = document.querySelector(`[data-option="${optionIndex}"]`);
        selectedOption.classList.add('selected-answer');

        this.selectedAnswer = optionIndex;
    }

    nextQuestion() {
        if (this.selectedAnswer !== null) {
            this.checkAnswer();
        }

        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.displayCurrentQuestion();
        } else {
            this.completeQuiz();
        }
    }

    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.displayCurrentQuestion();
        }
    }

    checkAnswer() {
        if (this.selectedAnswer === null) return;

        const question = this.questions[this.currentQuestion];
        const isCorrect = this.selectedAnswer === question.correct;

        // Store answer
        this.answers[this.currentQuestion] = {
            selected: this.selectedAnswer,
            correct: isCorrect,
            timeSpent: this.questionTimeSpent
        };

        if (isCorrect) {
            this.score++;
        }

        this.updateScore();
        this.updateProgress();
    }

    skipQuestion() {
        // Mark as skipped
        this.answers[this.currentQuestion] = {
            selected: null,
            correct: false,
            skipped: true,
            timeSpent: this.questionTimeSpent
        };

        this.nextQuestion();
    }

    showHint() {
        const question = this.questions[this.currentQuestion];
        if (question.hint) {
            this.showNotification(`💡 ${question.hint}`, 'info');
        }
    }

    updateQuizHeader() {
        document.getElementById('total-questions').textContent = this.questions.length;
        document.getElementById('quiz-title').textContent = this.getQuizTitle();
        document.getElementById('quiz-description').textContent = this.getQuizDescription();
    }

    getQuizTitle() {
        if (this.quizConfig.unit === 0) {
            return 'Mixed Unit Quiz';
        } else {
            return `Unit ${this.quizConfig.unit} Quiz`;
        }
    }

    getQuizDescription() {
        const parts = [];
        if (this.quizConfig.questionType !== 'all') {
            parts.push(this.quizConfig.questionType);
        }
        if (this.quizConfig.difficulty !== 'all') {
            parts.push(this.quizConfig.difficulty);
        }
        parts.push('questions');
        
        return parts.join(' ');
    }

    updateScore() {
        document.getElementById('current-score').textContent = this.score;
        document.getElementById('live-score').textContent = `${this.score}/${this.questions.length}`;
    }

    updateProgress() {
        const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
        document.getElementById('quiz-progress-bar').style.width = `${progress}%`;
        document.getElementById('progress-percentage').textContent = `${Math.round(progress)}%`;
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prev-question-btn');
        const nextBtn = document.getElementById('next-question-btn');

        prevBtn.style.display = this.currentQuestion > 0 ? 'block' : 'none';
        
        if (this.currentQuestion === this.questions.length - 1) {
            nextBtn.textContent = 'Finish Quiz';
        } else {
            nextBtn.textContent = 'Next →';
        }
    }

    updateQuestionNavigation() {
        const navigationContainer = document.getElementById('question-navigation');
        
        navigationContainer.innerHTML = this.questions.map((_, index) => {
            const isAnswered = this.answers[index] !== undefined;
            const isCurrent = index === this.currentQuestion;
            const isCorrect = isAnswered && this.answers[index].correct;
            
            let classes = 'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium cursor-pointer transition-colors ';
            
            if (isCurrent) {
                classes += 'bg-orange-500 text-white ';
            } else if (isAnswered) {
                classes += isCorrect ? 'bg-green-500 text-white ' : 'bg-red-500 text-white ';
            } else {
                classes += 'bg-gray-200 text-gray-700 hover:bg-gray-300 ';
            }
            
            return `<div class="${classes}" onclick="goToQuestion(${index})">${index + 1}</div>`;
        }).join('');
    }

    goToQuestion(questionIndex) {
        if (this.answers[this.currentQuestion] !== undefined || this.selectedAnswer !== null) {
            this.checkAnswer();
        }
        
        this.currentQuestion = questionIndex;
        this.displayCurrentQuestion();
    }

    startTimer() {
        let timeRemaining = this.quizConfig.timeLimit * 60; // Convert to seconds
        
        this.timerInterval = setInterval(() => {
            timeRemaining--;
            
            const minutes = Math.floor(timeRemaining / 60);
            const seconds = timeRemaining % 60;
            document.getElementById('quiz-timer').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            if (timeRemaining <= 0) {
                this.completeQuiz();
            }
        }, 1000);
    }

    startQuestionTimer() {
        this.questionStartTime = Date.now();
        
        if (this.questionTimerInterval) {
            clearInterval(this.questionTimerInterval);
        }
        
        this.questionTimerInterval = setInterval(() => {
            this.questionTimeSpent = Math.round((Date.now() - this.questionStartTime) / 1000);
            
            const minutes = Math.floor(this.questionTimeSpent / 60);
            const seconds = this.questionTimeSpent % 60;
            document.getElementById('question-timer').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }

    completeQuiz() {
        // Stop timers
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        if (this.questionTimerInterval) {
            clearInterval(this.questionTimerInterval);
        }

        // Calculate final score and time
        const totalTime = Math.round((Date.now() - this.startTime) / 1000);
        const accuracy = Math.round((this.score / this.questions.length) * 100);

        // Show results
        this.showResults(accuracy, totalTime);
        
        // Save progress
        this.saveQuizProgress(accuracy, totalTime);
    }

    showResults(accuracy, totalTime) {
        const modal = document.getElementById('results-modal');
        
        // Update results
        document.getElementById('final-score').textContent = `${accuracy}%`;
        document.getElementById('correct-answers').textContent = this.score;
        document.getElementById('time-taken').textContent = this.formatTime(totalTime);

        // Choose appropriate icon and message
        const icon = document.getElementById('final-icon');
        const description = document.getElementById('results-description');
        
        if (accuracy >= 90) {
            icon.textContent = '🏆';
            description.textContent = 'Outstanding performance! You have mastered this material.';
        } else if (accuracy >= 70) {
            icon.textContent = '🎉';
            description.textContent = 'Great job! You have a good understanding of the material.';
        } else if (accuracy >= 50) {
            icon.textContent = '👍';
            description.textContent = 'Good effort! Keep practicing to improve your score.';
        } else {
            icon.textContent = '💪';
            description.textContent = 'Keep studying! You can improve with more practice.';
        }

        // Show performance chart
        this.showPerformanceChart();

        modal.classList.remove('hidden');
    }

    showPerformanceChart() {
        const chartElement = document.getElementById('performance-chart');
        const chart = echarts.init(chartElement);

        // Calculate performance by question type
        const performanceByType = {};
        this.questions.forEach((question, index) => {
            const type = question.type;
            if (!performanceByType[type]) {
                performanceByType[type] = { correct: 0, total: 0 };
            }
            performanceByType[type].total++;
            if (this.answers[index] && this.answers[index].correct) {
                performanceByType[type].correct++;
            }
        });

        const data = Object.keys(performanceByType).map(type => ({
            name: type.charAt(0).toUpperCase() + type.slice(1),
            value: Math.round((performanceByType[type].correct / performanceByType[type].total) * 100)
        }));

        const option = {
            tooltip: {
                trigger: 'item',
                formatter: '{a} <br/>{b}: {c}%'
            },
            series: [{
                name: 'Performance',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: {
                    show: false,
                    position: 'center'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: '18',
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: false
                },
                data: data.map((item, index) => ({
                    ...item,
                    itemStyle: {
                        color: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'][index % 4]
                    }
                }))
            }]
        };

        chart.setOption(option);
    }

    retryQuiz() {
        // Reset quiz state
        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        this.selectedAnswer = null;
        this.startTime = Date.now();

        // Hide results modal
        document.getElementById('results-modal').classList.add('hidden');

        // Regenerate questions
        this.generateQuestions();

        // Display first question
        this.displayCurrentQuestion();
        this.updateQuizHeader();

        // Restart timer if needed
        if (this.quizConfig.timeLimit > 0) {
            this.startTimer();
        }
    }

    newQuiz() {
        // Hide results and quiz interface
        document.getElementById('results-modal').classList.add('hidden');
        document.getElementById('quiz-interface').classList.add('hidden');
        
        // Show config interface
        document.getElementById('quiz-config').classList.remove('hidden');
        
        // Reset state
        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        this.selectedAnswer = null;
        
        // Stop any running timers
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        if (this.questionTimerInterval) {
            clearInterval(this.questionTimerInterval);
        }
    }

    reviewAnswers() {
        // This would show a detailed review of all answers
        alert('Answer review feature - This would show detailed explanations for each question.');
    }

    loadQuizStats() {
        // Load and display quiz statistics
        // This would typically fetch from localStorage or a database
        const stats = {
            totalQuizzes: 12,
            averageScore: 78,
            bestScore: 95,
            timeSpent: 2.5
        };

        document.getElementById('total-quizzes').textContent = stats.totalQuizzes;
        document.getElementById('average-score').textContent = `${stats.averageScore}%`;
        document.getElementById('best-score').textContent = `${stats.bestScore}%`;
        document.getElementById('time-spent').textContent = `${stats.timeSpent}h`;
    }

    saveQuizProgress(accuracy, totalTime) {
        const progress = {
            unit: this.quizConfig.unit,
            questionType: this.quizConfig.questionType,
            difficulty: this.quizConfig.difficulty,
            score: this.score,
            totalQuestions: this.questions.length,
            accuracy: accuracy,
            timeSpent: totalTime,
            answers: this.answers,
            completedAt: new Date().toISOString()
        };

        const quizHistory = JSON.parse(localStorage.getItem('quizHistory') || '[]');
        quizHistory.push(progress);
        localStorage.setItem('quizHistory', JSON.stringify(quizHistory));
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 p-4 rounded-lg text-white z-50 ${
            type === 'success' ? 'bg-green-500' : 
            type === 'error' ? 'bg-red-500' : 'bg-blue-500'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    setupEventListeners() {
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (document.getElementById('quiz-interface').classList.contains('hidden')) return;
            
            if (e.key >= '1' && e.key <= '4') {
                const optionIndex = parseInt(e.key) - 1;
                this.selectAnswer(optionIndex);
            } else if (e.key === 'Enter') {
                this.nextQuestion();
            } else if (e.key === 'h' || e.key === 'H') {
                this.showHint();
            } else if (e.key === 's' || e.key === 'S') {
                this.skipQuestion();
            } else if (e.key === 'ArrowLeft') {
                this.previousQuestion();
            }
        });
    }
}

// Global functions for UI interactions
function startQuiz() {
    quizApp.startQuiz();
}

function selectAnswer(optionIndex) {
    quizApp.selectAnswer(optionIndex);
}

function nextQuestion() {
    quizApp.nextQuestion();
}

function previousQuestion() {
    quizApp.previousQuestion();
}

function skipQuestion() {
    quizApp.skipQuestion();
}

function showHint() {
    quizApp.showHint();
}

function goToQuestion(questionIndex) {
    quizApp.goToQuestion(questionIndex);
}

function retryQuiz() {
    quizApp.retryQuiz();
}

function newQuiz() {
    quizApp.newQuiz();
}

function reviewAnswers() {
    quizApp.reviewAnswers();
}

// Initialize the quiz app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.quizApp = new QuizApp();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuizApp;
}