// Grammar Learning System
class GrammarApp {
    constructor() {
        this.currentUnit = parseInt(localStorage.getItem('selectedUnit')) || 1;
        this.currentExercise = 0;
        this.currentQuestion = 0;
        this.score = 0;
        this.answers = [];
        this.hintsUsed = 0;
        this.exerciseStartTime = Date.now();
        
        this.init();
    }

    init() {
        this.initializeUnits();
        this.loadCurrentUnit();
        this.setupEventListeners();
        this.displayCurrentExercise();
    }

    initializeUnits() {
        this.units = {
            1: {
                title: 'Family Life',
                exercises: [
                    {
                        title: 'Present Simple Tense',
                        description: 'Learn and practice the present simple tense for daily routines and habits',
                        rules: [
                            {
                                title: 'Present Simple - Positive',
                                content: 'Subject + verb (add -s for he/she/it)',
                                example: 'I work, You work, He works, She works, It works, We work, They work'
                            },
                            {
                                title: 'Present Simple - Negative',
                                content: 'Subject + do/does + not + verb',
                                example: 'I don\'t work, He doesn\'t work, They don\'t work'
                            },
                            {
                                title: 'Present Simple - Questions',
                                content: 'Do/Does + subject + verb?',
                                example: 'Do you work? Does he work? Do they work?'
                            },
                            {
                                title: 'Time Expressions',
                                content: 'always, usually, often, sometimes, never, every day',
                                example: 'She always gets up at 6 AM. I usually go to bed at 10 PM.'
                            }
                        ],
                        questions: [
                            {
                                question: 'My father ___ to work every day.',
                                options: ['drive', 'drives', 'driving', 'to drive'],
                                correct: 1,
                                explanation: 'With "he" (my father), we add -s to the verb in present simple.',
                                hint: 'Think about the subject "my father" - is it he/she/it?'
                            },
                            {
                                question: '___ your mother cook dinner every evening?',
                                options: ['Do', 'Does', 'Is', 'Are'],
                                correct: 1,
                                explanation: 'We use "Does" for questions with he/she/it in present simple.',
                                hint: 'The subject is "your mother" - use "Does" for she.'
                            },
                            {
                                question: 'My siblings and I ___ TV in the evening.',
                                options: ['watch', 'watches', 'watching', 'to watch'],
                                correct: 0,
                                explanation: 'With "we" (my siblings and I), we use the base form of the verb.',
                                hint: 'The subject is "my siblings and I" - this means "we".'
                            },
                            {
                                question: 'She ___ play video games during weekdays.',
                                options: ['don\'t', 'doesn\'t', 'isn\'t', 'aren\'t'],
                                correct: 1,
                                explanation: 'Negative with "she" - use "doesn\'t" + base verb.',
                                hint: 'With "she", we use "doesn\'t" for negative sentences.'
                            },
                            {
                                question: 'What time ___ your brother go to bed?',
                                options: ['do', 'does', 'is', 'are'],
                                correct: 1,
                                explanation: 'Question with "your brother" (he) - use "Does" at the beginning.',
                                hint: '"Your brother" means "he" - use "Does" for questions.'
                            },
                            {
                                question: 'My grandparents ___ in the countryside.',
                                options: ['live', 'lives', 'living', 'to live'],
                                correct: 0,
                                explanation: 'With "they" (grandparents), use the base form of the verb.',
                                hint: '"Grandparents" means "they" - use base verb form.'
                            },
                            {
                                question: '___ you help your parents with housework?',
                                options: ['Do', 'Does', 'Are', 'Is'],
                                correct: 0,
                                explanation: 'Question with "you" - use "Do" at the beginning.',
                                hint: 'With "you", we always use "Do" in questions.'
                            },
                            {
                                question: 'My sister ___ homework after school.',
                                options: ['do', 'does', 'doing', 'to do'],
                                correct: 1,
                                explanation: 'With "she" (my sister), add -s to the verb in present simple.',
                                hint: '"My sister" means "she" - add -s to the verb.'
                            },
                            {
                                question: 'We ___ dinner together as a family.',
                                options: ['have', 'has', 'having', 'to have'],
                                correct: 0,
                                explanation: 'With "we", use the base form of the verb in present simple.',
                                hint: 'The subject is "we" - use base verb form.'
                            },
                            {
                                question: '___ your father read newspapers in the morning?',
                                options: ['Do', 'Does', 'Is', 'Are'],
                                correct: 1,
                                explanation: 'Question with "your father" (he) - use "Does" at the beginning.',
                                hint: '"Your father" means "he" - use "Does" for questions.'
                            },
                            {
                                question: 'My brother and I ___ football on weekends.',
                                options: ['play', 'plays', 'playing', 'to play'],
                                correct: 0,
                                explanation: 'With "we" (my brother and I), use the base form of the verb.',
                                hint: '"My brother and I" means "we" - use base verb.'
                            },
                            {
                                question: 'She always ___ her room on Saturdays.',
                                options: ['clean', 'cleans', 'cleaning', 'to clean'],
                                correct: 1,
                                explanation: 'With "she" and "always" (time expression), add -s to the verb.',
                                hint: 'The subject is "she" and we have "always" - add -s.'
                            },
                            {
                                question: 'My parents ___ go out on weekdays.',
                                options: ['don\'t', 'doesn\'t', 'isn\'t', 'aren\'t'],
                                correct: 0,
                                explanation: 'Negative with "they" (parents) - use "don\'t" + base verb.',
                                hint: '"Parents" means "they" - use "don\'t" for negative.'
                            },
                            {
                                question: 'How often ___ your family eat out?',
                                options: ['do', 'does', 'is', 'are'],
                                correct: 0,
                                explanation: 'Question with "your family" (they) - use "Do" at the beginning.',
                                hint: '"Your family" means "they" - use "Do" for questions.'
                            },
                            {
                                question: 'My little brother ___ cartoons every morning.',
                                options: ['watch', 'watches', 'watching', 'to watch'],
                                correct: 1,
                                explanation: 'With "he" (my little brother), add -s to the verb in present simple.',
                                hint: '"My little brother" means "he" - add -s to the verb.'
                            }
                        ]
                    },
                    // Add more exercises for other grammar topics
                    {
                        title: 'Family Vocabulary',
                        description: 'Learn essential vocabulary related to family relationships and dynamics',
                        rules: [
                            {
                                title: 'Family Members',
                                content: 'Immediate family vs extended family',
                                example: 'Parents, siblings, grandparents, cousins, aunts, uncles'
                            },
                            {
                                title: 'Family Relationships',
                                content: 'Words describing family connections and dynamics',
                                example: 'generation gap, household chores, family values, upbringing'
                            }
                        ],
                        questions: [
                            // Add vocabulary questions here
                        ]
                    }
                ]
            },
            2: {
                title: 'Environment',
                exercises: [
                    {
                        title: 'Environmental Vocabulary',
                        description: 'Learn key terms related to environmental protection and climate change',
                        rules: [
                            {
                                title: 'Climate Terms',
                                content: 'Essential vocabulary for discussing environmental issues',
                                example: 'climate change, global warming, carbon footprint, greenhouse effect'
                            },
                            {
                                title: 'Conservation Terms',
                                content: 'Words related to protecting the environment',
                                example: 'recycle, renewable energy, sustainable, conservation, biodiversity'
                            }
                        ],
                        questions: [
                            // Add environmental vocabulary questions
                        ]
                    }
                ]
            }
            // Add more units...
        };
    }

    loadCurrentUnit() {
        const unitData = this.units[this.currentUnit];
        if (!unitData) {
            this.currentUnit = 1;
            this.loadCurrentUnit();
            return;
        }
        
        this.currentExercise = 0;
        this.exercises = unitData.exercises;
        this.updateUI();
    }

    displayCurrentExercise() {
        const exercise = this.exercises[this.currentExercise];
        if (!exercise) return;

        // Update lesson content
        document.getElementById('lesson-title').textContent = exercise.title;
        document.getElementById('lesson-text').innerHTML = `
            <p class="text-lg text-gray-700 leading-relaxed mb-6">${exercise.description}</p>
        `;

        // Update grammar rules
        this.displayGrammarRules(exercise.rules);

        // Initialize exercise
        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        this.exerciseStartTime = Date.now();
        this.displayCurrentQuestion();
    }

    displayGrammarRules(rules) {
        const rulesContainer = document.getElementById('grammar-rules');
        rulesContainer.innerHTML = rules.map((rule, index) => `
            <div class="grammar-rule bg-blue-50 p-4 rounded-lg cursor-pointer" onclick="toggleRule(${index})">
                <div class="font-semibold text-blue-800 mb-2">${rule.title}</div>
                <div class="text-sm text-blue-600 mb-2">${rule.content}</div>
                <div class="expandable-content" id="rule-${index}">
                    <div class="text-sm text-gray-700 bg-white p-3 rounded border-l-4 border-blue-300 mt-2">
                        <strong>Example:</strong> ${rule.example}
                    </div>
                </div>
            </div>
        `).join('');
    }

    displayCurrentQuestion() {
        const exercise = this.exercises[this.currentExercise];
        const question = exercise.questions[this.currentQuestion];
        if (!question) {
            this.completeExercise();
            return;
        }

        // Update question info
        document.getElementById('question-number').textContent = this.currentQuestion + 1;
        document.getElementById('total-questions-exercise').textContent = exercise.questions.length;
        document.getElementById('question-text').textContent = 'Choose the correct answer:';
        document.getElementById('question-content').textContent = question.question;

        // Update answer options
        const optionsContainer = document.getElementById('answer-options');
        optionsContainer.innerHTML = question.options.map((option, index) => `
            <button class="exercise-option p-4 border-2 border-gray-200 rounded-lg text-left hover:border-blue-300 transition-colors" 
                    onclick="selectAnswer(${index})" data-option="${index}">
                <div class="flex items-center">
                    <div class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3 font-semibold">
                        ${String.fromCharCode(65 + index)}
                    </div>
                    <span>${option}</span>
                </div>
            </button>
        `).join('');

        // Update progress
        const progress = ((this.currentQuestion) / exercise.questions.length) * 100;
        document.getElementById('exercise-progress').style.width = `${progress}%`;

        // Reset feedback
        this.hideFeedback();
        this.updateNavigationButtons();
    }

    selectAnswer(optionIndex) {
        // Remove previous selections
        document.querySelectorAll('.exercise-option').forEach(option => {
            option.classList.remove('border-blue-500', 'bg-blue-50');
        });

        // Highlight selected option
        const selectedOption = document.querySelector(`[data-option="${optionIndex}"]`);
        selectedOption.classList.add('border-blue-500', 'bg-blue-50');

        // Store answer
        this.selectedAnswer = optionIndex;
        
        // Enable check answer button
        document.getElementById('check-answer-btn').disabled = false;
        document.getElementById('check-answer-btn').classList.remove('opacity-50');
    }

    checkAnswer() {
        if (this.selectedAnswer === undefined) return;

        const exercise = this.exercises[this.currentExercise];
        const question = exercise.questions[this.currentQuestion];
        const isCorrect = this.selectedAnswer === question.correct;

        // Store answer
        this.answers.push({
            questionIndex: this.currentQuestion,
            selectedAnswer: this.selectedAnswer,
            correct: isCorrect
        });

        if (isCorrect) {
            this.score++;
        }

        // Show feedback
        this.showFeedback(isCorrect, question);

        // Update option styling
        document.querySelectorAll('.exercise-option').forEach((option, index) => {
            option.classList.remove('border-blue-500', 'bg-blue-50');
            if (index === question.correct) {
                option.classList.add('correct-answer', 'text-white');
            } else if (index === this.selectedAnswer && !isCorrect) {
                option.classList.add('incorrect-answer', 'text-white');
            }
            option.style.pointerEvents = 'none';
        });

        // Update score
        this.updateScore();
        this.updateNavigationButtons();

        // Clear selection
        this.selectedAnswer = undefined;
    }

    showFeedback(isCorrect, question) {
        const feedbackSection = document.getElementById('feedback-section');
        const feedbackIcon = document.getElementById('feedback-icon');
        const feedbackTitle = document.getElementById('feedback-title');
        const feedbackExplanation = document.getElementById('feedback-explanation');

        feedbackSection.classList.remove('hidden');
        
        if (isCorrect) {
            feedbackSection.className = 'bg-green-50 border border-green-200 rounded-lg p-4 mb-6';
            feedbackIcon.textContent = '✅';
            feedbackTitle.textContent = 'Correct!';
            feedbackTitle.className = 'font-semibold text-green-800 mb-2';
            feedbackExplanation.textContent = question.explanation;
            feedbackExplanation.className = 'text-green-700';
        } else {
            feedbackSection.className = 'bg-red-50 border border-red-200 rounded-lg p-4 mb-6';
            feedbackIcon.textContent = '❌';
            feedbackTitle.textContent = 'Not quite right';
            feedbackTitle.className = 'font-semibold text-red-800 mb-2';
            feedbackExplanation.textContent = question.explanation;
            feedbackExplanation.className = 'text-red-700';
        }

        // Animate feedback appearance
        anime({
            targets: feedbackSection,
            opacity: [0, 1],
            translateY: [-20, 0],
            duration: 300,
            easing: 'easeOutExpo'
        });
    }

    hideFeedback() {
        document.getElementById('feedback-section').classList.add('hidden');
    }

    showHint() {
        const exercise = this.exercises[this.currentExercise];
        const question = exercise.questions[this.currentQuestion];
        
        if (question.hint) {
            alert(`💡 Hint: ${question.hint}`);
            this.hintsUsed++;
        }
    }

    nextQuestion() {
        if (this.currentQuestion < this.exercises[this.currentExercise].questions.length - 1) {
            this.currentQuestion++;
            this.displayCurrentQuestion();
        } else {
            this.completeExercise();
        }
    }

    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.displayCurrentQuestion();
        }
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prev-question-btn');
        const nextBtn = document.getElementById('next-question-btn');
        const checkBtn = document.getElementById('check-answer-btn');

        // Previous button
        prevBtn.style.display = this.currentQuestion > 0 ? 'block' : 'none';

        // Check answer button
        if (this.selectedAnswer !== undefined) {
            checkBtn.disabled = false;
            checkBtn.classList.remove('opacity-50');
        } else {
            checkBtn.disabled = true;
            checkBtn.classList.add('opacity-50');
        }

        // Next button
        const hasAnswered = this.answers.some(a => a.questionIndex === this.currentQuestion);
        nextBtn.style.display = hasAnswered ? 'block' : 'none';
        checkBtn.style.display = hasAnswered ? 'none' : 'block';
    }

    updateScore() {
        document.getElementById('current-score').textContent = this.score;
    }

    updateUI() {
        const unitData = this.units[this.currentUnit];
        if (!unitData) return;
        
        document.getElementById('current-unit').textContent = this.currentUnit;
        document.getElementById('current-unit-title').textContent = unitData.title;
        
        const totalQuestions = this.exercises[this.currentExercise]?.questions.length || 0;
        document.getElementById('total-questions').textContent = totalQuestions;
        document.getElementById('total-exercises').textContent = this.exercises.length;
    }

    completeExercise() {
        const exercise = this.exercises[this.currentExercise];
        const totalQuestions = exercise.questions.length;
        const accuracy = Math.round((this.score / totalQuestions) * 100);
        const timeSpent = Math.round((Date.now() - this.exerciseStartTime) / 1000);

        // Hide exercise section
        document.getElementById('exercise-section').style.display = 'none';

        // Show summary
        const summarySection = document.getElementById('exercise-summary');
        summarySection.classList.remove('hidden');

        // Update summary content
        document.getElementById('correct-answers').textContent = this.score;
        document.getElementById('incorrect-answers').textContent = totalQuestions - this.score;
        document.getElementById('accuracy-percentage').textContent = `${accuracy}%`;

        // Choose appropriate icon based on performance
        const summaryIcon = document.getElementById('summary-icon');
        if (accuracy >= 90) {
            summaryIcon.textContent = '🏆';
        } else if (accuracy >= 70) {
            summaryIcon.textContent = '🎉';
        } else if (accuracy >= 50) {
            summaryIcon.textContent = '👍';
        } else {
            summaryIcon.textContent = '💪';
        }

        // Save progress
        this.saveProgress();

        // Animate summary appearance
        anime({
            targets: summarySection,
            opacity: [0, 1],
            translateY: [50, 0],
            duration: 500,
            easing: 'easeOutExpo'
        });
    }

    retryExercise() {
        this.currentQuestion = 0;
        this.score = 0;
        this.answers = [];
        this.selectedAnswer = undefined;
        this.exerciseStartTime = Date.now();
        
        document.getElementById('exercise-summary').classList.add('hidden');
        document.getElementById('exercise-section').style.display = 'block';
        
        this.displayCurrentQuestion();
    }

    nextExercise() {
        if (this.currentExercise < this.exercises.length - 1) {
            this.currentExercise++;
            this.currentQuestion = 0;
            this.score = 0;
            this.answers = [];
            this.selectedAnswer = undefined;
            this.exerciseStartTime = Date.now();
            
            document.getElementById('exercise-summary').classList.add('hidden');
            document.getElementById('exercise-section').style.display = 'block';
            
            this.displayCurrentExercise();
        } else {
            alert('🎉 Congratulations! You have completed all exercises for this unit!');
        }
    }

    saveProgress() {
        const progress = {
            unit: this.currentUnit,
            exercise: this.currentExercise,
            score: this.score,
            answers: this.answers,
            hintsUsed: this.hintsUsed,
            completedAt: new Date().toISOString()
        };
        
        localStorage.setItem(`grammarProgress_${this.currentUnit}_${this.currentExercise}`, JSON.stringify(progress));
    }

    setupEventListeners() {
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key >= '1' && e.key <= '4') {
                const optionIndex = parseInt(e.key) - 1;
                const options = document.querySelectorAll('.exercise-option');
                if (options[optionIndex]) {
                    this.selectAnswer(optionIndex);
                }
            } else if (e.key === 'Enter') {
                const checkBtn = document.getElementById('check-answer-btn');
                if (checkBtn && !checkBtn.disabled && checkBtn.style.display !== 'none') {
                    this.checkAnswer();
                } else {
                    this.nextQuestion();
                }
            } else if (e.key === 'h' || e.key === 'H') {
                this.showHint();
            }
        });
    }
}

// Global functions for UI interactions
function selectAnswer(optionIndex) {
    grammarApp.selectAnswer(optionIndex);
}

function checkAnswer() {
    grammarApp.checkAnswer();
}

function nextQuestion() {
    grammarApp.nextQuestion();
}

function previousQuestion() {
    grammarApp.previousQuestion();
}

function showHint() {
    grammarApp.showHint();
}

function toggleRule(index) {
    const content = document.getElementById(`rule-${index}`);
    content.classList.toggle('expanded');
}

function retryExercise() {
    grammarApp.retryExercise();
}

function nextExercise() {
    grammarApp.nextExercise();
}

// Initialize the grammar app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.grammarApp = new GrammarApp();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GrammarApp;
}