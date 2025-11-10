// Listening Comprehension System
class ListeningApp {
    constructor() {
        this.currentUnit = parseInt(localStorage.getItem('selectedUnit')) || 1;
        this.currentAudio = 0;
        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        this.listenCount = 0;
        this.isPlaying = false;
        this.currentTime = 0;
        this.duration = 0;
        this.audioContext = null;
        this.audioData = [];
        
        this.init();
    }

    init() {
        this.initializeAudioData();
        this.loadCurrentUnit();
        this.setupEventListeners();
        this.displayCurrentAudio();
    }

    initializeAudioData() {
        this.audioData = {
            1: [
                {
                    title: "Family Planning Discussion",
                    description: "A conversation between parents about family decisions",
                    duration: "3:45",
                    transcript: `Sarah: Hi Tom, we need to talk about our plans for the summer vacation. The kids are really excited about going to the beach house.

                    Tom: I know, but I'm worried about the cost. We have that car repair bill coming up, and Emma needs new braces.

                    Sarah: That's true, but we haven't had a family vacation in two years. The children deserve some time away from the city.

                    Tom: You're right about that. Maybe we could compromise and go for just one week instead of two?

                    Sarah: That could work. We could also save money by cooking most of our meals at the house instead of eating out.

                    Tom: Good idea. And we could drive instead of flying to save even more money.

                    Sarah: Perfect! I'll start looking at dates. Maybe we could go in July when the weather is best.

                    Tom: July sounds good. Let me check my work schedule and see when I can take time off.

                    Sarah: Great! The kids will be so happy. We can tell them tonight at dinner.

                    Tom: They're going to love it. It'll be nice to spend some quality family time together.`,
                    
                    questions: [
                        {
                            question: "What is the main topic of the conversation?",
                            options: [
                                "Planning a family vacation",
                                "Discussing car repairs",
                                "Talking about school schedules",
                                "Planning a business trip"
                            ],
                            correct: 0,
                            explanation: "The conversation is primarily about planning a summer vacation for the family."
                        },
                        {
                            question: "What is Tom worried about?",
                            options: [
                                "The children's health",
                                "The cost of the vacation",
                                "His work schedule",
                                "The weather conditions"
                            ],
                            correct: 1,
                            explanation: "Tom expresses concern about the cost of the vacation, mentioning car repairs and braces for Emma."
                        },
                        {
                            question: "How long has it been since their last family vacation?",
                            options: [
                                "One year",
                                "Two years",
                                "Three years",
                                "Six months"
                            ],
                            correct: 1,
                            explanation: "Sarah mentions that they haven't had a family vacation in two years."
                        },
                        {
                            question: "What compromise do they agree on?",
                            options: [
                                "Going for one week instead of two",
                                "Flying instead of driving",
                                "Eating out every meal",
                                "Going in August instead of July"
                            ],
                            correct: 0,
                            explanation: "Tom suggests going for just one week instead of two as a compromise, and Sarah agrees."
                        },
                        {
                            question: "How do they plan to save money on food?",
                            options: [
                                "Eating at expensive restaurants",
                                "Cooking meals at the house",
                                "Skipping meals",
                                "Ordering takeout"
                            ],
                            correct: 1,
                            explanation: "Sarah suggests cooking most of their meals at the house to save money."
                        },
                        {
                            question: "When do they plan to tell the children?",
                            options: [
                                "Tomorrow morning",
                                "Tonight at dinner",
                                "Next week",
                                "After checking the weather"
                            ],
                            correct: 1,
                            explanation: "Sarah suggests telling the children tonight at dinner, and Tom agrees."
                        }
                    ]
                },
                {
                    title: "School Parent-Teacher Meeting",
                    description: "A discussion about a student's progress at school",
                    duration: "4:12",
                    transcript: `Teacher: Good afternoon, Mrs. Johnson. Thank you for coming to talk about Michael's progress.

                    Mrs. Johnson: Thank you for having me. How is he doing in your class?

                    Teacher: Overall, Michael is a bright student. His math skills are excellent, and he participates actively in science discussions.

                    Mrs. Johnson: That's wonderful to hear. He's always been interested in science.

                    Teacher: Yes, it's great to see his enthusiasm. However, I wanted to discuss his reading comprehension. He seems to struggle with longer texts.

                    Mrs. Johnson: I noticed that at home too. He prefers math and science books but avoids fiction.

                    Teacher: That's common with students who have strong analytical minds. The good news is that we can work on this together.

                    Mrs. Johnson: What do you recommend?

                    Teacher: I've suggested that Michael join our after-school reading club. It's designed to make reading more engaging through games and group activities.

                    Mrs. Johnson: That sounds perfect! When does it meet?

                    Teacher: Every Tuesday and Thursday from 3:30 to 4:30. The program has helped many students improve their reading skills.

                    Mrs. Johnson: We'll definitely sign him up. Is there anything else we should work on at home?

                    Teacher: Yes, try to make reading a family activity. Maybe read together for 20 minutes each evening. Also, let him choose books that interest him, even if they're not traditional literature.

                    Mrs. Johnson: That's a great idea. We could all benefit from reading more as a family.

                    Teacher: Absolutely. And please don't worry too much. Michael is a wonderful student with great potential. This is just one area where he needs a little extra support.

                    Mrs. Johnson: Thank you so much for your guidance. We'll start implementing these suggestions right away.

                    Teacher: My pleasure. Let's check in again in a month to see how he's progressing.`,
                    
                    questions: [
                        {
                            question: "What is the main purpose of this meeting?",
                            options: [
                                "To discuss Michael's behavior problems",
                                "To talk about Michael's academic progress",
                                "To plan a school event",
                                "To complain about the curriculum"
                            ],
                            correct: 1,
                            explanation: "The meeting is to discuss Michael's academic progress, particularly his strengths and areas needing improvement."
                        },
                        {
                            question: "In which subjects does Michael excel?",
                            options: [
                                "English and History",
                                "Math and Science",
                                "Art and Music",
                                "Physical Education"
                            ],
                            correct: 1,
                            explanation: "The teacher mentions that Michael's math skills are excellent and he participates actively in science discussions."
                        },
                        {
                            question: "What challenge does Michael face?",
                            options: [
                                "He doesn't participate in class",
                                "He struggles with reading comprehension",
                                "He has behavior problems",
                                "He doesn't get along with other students"
                            ],
                            correct: 1,
                            explanation: "The teacher mentions that Michael struggles with reading comprehension, particularly with longer texts."
                        },
                        {
                            question: "What solution does the teacher suggest?",
                            options: [
                                "Extra homework assignments",
                                "Joining the after-school reading club",
                                "Changing to a different class",
                                "Getting a private tutor"
                            ],
                            correct: 1,
                            explanation: "The teacher suggests that Michael join the after-school reading club that meets on Tuesdays and Thursdays."
                        },
                        {
                            question: "How often should the family read together?",
                            options: [
                                "30 minutes daily",
                                "20 minutes each evening",
                                "One hour on weekends",
                                "Only when Michael wants to"
                            ],
                            correct: 1,
                            explanation: "The teacher suggests reading together for 20 minutes each evening as a family activity."
                        },
                        {
                            question: "When will they check Michael's progress again?",
                            options: [
                                "Next week",
                                "In two weeks",
                                "In a month",
                                "At the end of the semester"
                            ],
                            correct: 2,
                            explanation: "The teacher suggests checking in again in a month to see how Michael is progressing."
                        }
                    ]
                }
            ],
            2: [
                {
                    title: "Environmental Protection Discussion",
                    description: "A conversation about environmental conservation efforts",
                    duration: "3:28",
                    transcript: `Anna: Have you heard about the new recycling program in our neighborhood?

                    Mark: Yes, I saw the announcement. It's about time we had better recycling options.

                    Anna: I agree. I've been separating my recyclables for years, but it was confusing with all the different rules.

                    Mark: That's true. The new program seems much simpler. They accept more types of plastic now.

                    Anna: And they provide these color-coded bins which make it easier to sort everything properly.

                    Mark: I noticed that. Blue for paper, green for glass, yellow for plastic. Very straightforward.

                    Anna: The city is also organizing community clean-up events every month. The first one is next Saturday at Riverside Park.

                    Mark: I'd like to participate. What time does it start?

                    Anna: Registration begins at 8 AM, and the clean-up runs until noon. They provide gloves and trash bags.

                    Mark: That's convenient. Are many people signed up?

                    Anna: Over fifty people have already registered. The community response has been really positive.

                    Mark: That's wonderful. It's nice to see people taking environmental issues seriously.

                    Anna: Absolutely. Small actions by many people can make a big difference. Plus, it sets a good example for the children.

                    Mark: Speaking of children, my daughter's school is starting an environmental club. They're planning to plant trees in the spring.

                    Anna: That's fantastic! Education is so important. If children learn these habits early, they'll carry them into adulthood.

                    Mark: Exactly. They're also learning about composting and how to reduce food waste.

                    Anna: I should look into composting for my garden. Do you know if the city offers any composting workshops?

                    Mark: Yes, they do. The environmental department has free workshops every month. I can send you the schedule.

                    Anna: That would be great. Every little bit helps when it comes to protecting our environment.`,
                    
                    questions: [
                        {
                            question: "What is the main topic of the conversation?",
                            options: [
                                "City government policies",
                                "Environmental protection efforts",
                                "Neighborhood safety",
                                "School programs"
                            ],
                            correct: 1,
                            explanation: "The conversation focuses on various environmental protection efforts including recycling programs and community clean-up events."
                        },
                        {
                            question: "What makes the new recycling program easier?",
                            options: [
                                "It's free of charge",
                                "Color-coded bins and simpler rules",
                                "Home pickup service",
                                "Cash rewards for recycling"
                            ],
                            correct: 1,
                            explanation: "Anna mentions that the color-coded bins make sorting easier and the rules are simpler than before."
                        },
                        {
                            question: "When is the community clean-up event?",
                            options: [
                                "This Saturday",
                                "Next Saturday",
                                "Next month",
                                "Every weekend"
                            ],
                            correct: 1,
                            explanation: "Anna says the first community clean-up event is next Saturday at Riverside Park."
                        },
                        {
                            question: "How many people have registered for the clean-up?",
                            options: [
                                "About 30 people",
                                "Over 50 people",
                                "100 people",
                                "Only 20 people"
                            ],
                            correct: 1,
                            explanation: "Anna mentions that over fifty people have already registered for the clean-up event."
                        },
                        {
                            question: "What is Mark's daughter's school planning?",
                            options: [
                                "A recycling competition",
                                "An environmental club and tree planting",
                                "A field trip to a recycling center",
                                "A fundraiser for environmental causes"
                            ],
                            correct: 1,
                            explanation: "Mark mentions that his daughter's school is starting an environmental club and planning to plant trees in the spring."
                        },
                        {
                            question: "What does Anna want to learn more about?",
                            options: [
                                "Solar panel installation",
                                "Composting for her garden",
                                "Electric car charging stations",
                                "Water conservation methods"
                            ],
                            correct: 1,
                            explanation: "Anna asks about composting workshops for her garden, showing interest in learning more about composting."
                        }
                    ]
                }
            ]
        };
    }

    loadCurrentUnit() {
        const unitData = this.audioData[this.currentUnit];
        if (!unitData) {
            this.currentUnit = 1;
            this.loadCurrentUnit();
            return;
        }
        
        this.currentAudio = 0;
        this.audios = unitData;
        this.updateUI();
    }

    displayCurrentAudio() {
        const audio = this.audios[this.currentAudio];
        if (!audio) return;

        // Update audio information
        document.getElementById('audio-title').textContent = audio.title;
        document.getElementById('audio-description').textContent = audio.description;
        document.getElementById('total-time').textContent = audio.duration;
        document.getElementById('transcript-content').textContent = audio.transcript;

        // Initialize questions
        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        this.listenCount = 0;
        this.displayCurrentQuestion();
        this.updateProgress();
    }

    displayCurrentQuestion() {
        const audio = this.audios[this.currentAudio];
        const question = audio.questions[this.currentQuestion];
        if (!question) {
            this.completeListening();
            return;
        }

        // Update question info
        document.getElementById('current-question').textContent = this.currentQuestion + 1;
        document.getElementById('question-text').textContent = question.question;

        // Update answer options
        const optionsContainer = document.getElementById('answer-options');
        optionsContainer.innerHTML = question.options.map((option, index) => `
            <div class="listening-option p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 transition-colors" 
                 onclick="selectAnswer(${index})" data-option="${index}">
                <div class="flex items-center">
                    <div class="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center mr-3 font-semibold text-sm">
                        ${String.fromCharCode(65 + index)}
                    </div>
                    <span class="text-gray-800">${option}</span>
                </div>
            </div>
        `).join('');

        this.updateNavigationButtons();
    }

    selectAnswer(optionIndex) {
        // Remove previous selections
        document.querySelectorAll('.listening-option').forEach(option => {
            option.classList.remove('border-blue-500', 'bg-blue-50');
        });

        // Highlight selected option
        const selectedOption = document.querySelector(`[data-option="${optionIndex}"]`);
        selectedOption.classList.add('border-blue-500', 'bg-blue-50');

        // Store answer
        this.selectedAnswer = optionIndex;
        document.getElementById('check-btn').disabled = false;
    }

    checkAnswer() {
        if (this.selectedAnswer === undefined) return;

        const audio = this.audios[this.currentAudio];
        const question = audio.questions[this.currentQuestion];
        const isCorrect = this.selectedAnswer === question.correct;

        // Store answer
        this.answers[this.currentQuestion] = {
            selected: this.selectedAnswer,
            correct: isCorrect
        };

        if (isCorrect) {
            this.score++;
        }

        // Show feedback
        this.showFeedback(isCorrect, question);

        // Update option styling
        document.querySelectorAll('.listening-option').forEach((option, index) => {
            option.style.pointerEvents = 'none';
            if (index === question.correct) {
                option.classList.add('correct');
            } else if (index === this.selectedAnswer && !isCorrect) {
                option.classList.add('incorrect');
            }
        });

        this.updateProgress();
        this.updateNavigationButtons();
        this.selectedAnswer = undefined;
    }

    showFeedback(isCorrect, question) {
        const feedbackSection = document.getElementById('feedback-section');
        const feedbackIcon = document.getElementById('feedback-icon');
        const feedbackTitle = document.getElementById('feedback-title');
        const feedbackText = document.getElementById('feedback-text');

        feedbackSection.classList.remove('hidden');
        
        if (isCorrect) {
            feedbackSection.className = 'bg-green-50 border border-green-200 rounded-lg p-4';
            feedbackIcon.textContent = '✅';
            feedbackTitle.textContent = 'Correct!';
            feedbackTitle.className = 'font-semibold text-green-800 mb-2';
            feedbackText.textContent = question.explanation;
            feedbackText.className = 'text-sm text-green-700';
        } else {
            feedbackSection.className = 'bg-red-50 border border-red-200 rounded-lg p-4';
            feedbackIcon.textContent = '❌';
            feedbackTitle.textContent = 'Not quite right';
            feedbackTitle.className = 'font-semibold text-red-800 mb-2';
            feedbackText.textContent = question.explanation;
            feedbackText.className = 'text-sm text-red-700';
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

    updateProgress() {
        const audio = this.audios[this.currentAudio];
        const answeredCount = this.answers.filter(answer => answer !== undefined).length;
        
        document.getElementById('answered-count').textContent = `${answeredCount}/${audio.questions.length}`;
        document.getElementById('correct-count').textContent = this.score;
        document.getElementById('listen-count').textContent = this.listenCount;
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const checkBtn = document.getElementById('check-btn');

        prevBtn.style.display = this.currentQuestion > 0 ? 'block' : 'none';
        
        const isAnswered = this.answers[this.currentQuestion] !== undefined;
        checkBtn.disabled = isAnswered || this.selectedAnswer === undefined;
        nextBtn.style.display = isAnswered ? 'block' : 'none';
    }

    nextQuestion() {
        if (this.currentQuestion < this.audios[this.currentAudio].questions.length - 1) {
            this.currentQuestion++;
            this.displayCurrentQuestion();
        } else {
            this.completeListening();
        }
    }

    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.displayCurrentQuestion();
        }
    }

    completeListening() {
        const audio = this.audios[this.currentAudio];
        const accuracy = Math.round((this.score / audio.questions.length) * 100);

        // Show results modal
        this.showResults(accuracy);

        // Save progress
        this.saveProgress();
    }

    showResults(accuracy) {
        const modal = document.getElementById('results-modal');
        document.getElementById('final-score').textContent = `${accuracy}%`;
        document.getElementById('correct-answers').textContent = this.score;
        document.getElementById('listens-count-result').textContent = this.listenCount;

        // Choose appropriate icon
        const icon = document.getElementById('results-icon');
        if (accuracy >= 90) icon.textContent = '🏆';
        else if (accuracy >= 70) icon.textContent = '🎉';
        else if (accuracy >= 50) icon.textContent = '👍';
        else icon.textContent = '💪';

        modal.classList.remove('hidden');
    }

    togglePlay() {
        const playBtn = document.getElementById('play-btn');
        const playIcon = document.getElementById('play-icon');
        const visualizer = document.getElementById('audio-visualizer');

        if (this.isPlaying) {
            this.pauseAudio();
            playIcon.textContent = '▶️';
            visualizer.style.display = 'none';
        } else {
            this.playAudio();
            playIcon.textContent = '⏸️';
            visualizer.style.display = 'flex';
            this.listenCount++;
            this.updateProgress();
        }

        this.isPlaying = !this.isPlaying;
    }

    playAudio() {
        // Simulate audio playback
        this.startProgressSimulation();
        this.showNotification('🔊 Audio playing...', 'info');
    }

    pauseAudio() {
        // Simulate audio pause
        this.stopProgressSimulation();
        this.showNotification('⏸️ Audio paused', 'info');
    }

    replayAudio() {
        this.currentTime = 0;
        document.getElementById('progress-fill').style.width = '0%';
        document.getElementById('current-time').textContent = '0:00';
        this.listenCount++;
        this.updateProgress();
        
        if (!this.isPlaying) {
            this.togglePlay();
        }
        
        this.showNotification('🔁 Replaying audio...', 'info');
    }

    playSection() {
        // Simulate playing a specific section
        this.showNotification('🔊 Playing key section...', 'info');
        
        // Auto-play for 10 seconds simulation
        setTimeout(() => {
            this.showNotification('✅ Section complete', 'success');
        }, 3000);
    }

    playFromTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        this.showNotification(`⏪ Playing from ${minutes}:${remainingSeconds.toString().padStart(2, '0')}...`, 'info');
        
        if (!this.isPlaying) {
            this.togglePlay();
        }
    }

    adjustVolume(value) {
        this.showNotification(`🔊 Volume: ${value}%`, 'info');
    }

    changeSpeed(speed) {
        this.showNotification(`⚡ Speed: ${speed}x`, 'info');
    }

    toggleTranscript() {
        const transcriptSection = document.getElementById('transcript-section');
        transcriptSection.classList.toggle('hidden');
        
        const btn = document.querySelector('[onclick="toggleTranscript()"]');
        if (transcriptSection.classList.contains('hidden')) {
            btn.textContent = '📄 Transcript';
        } else {
            btn.textContent = '📄 Hide Transcript';
        }
    }

    startProgressSimulation() {
        this.progressInterval = setInterval(() => {
            if (this.currentTime < 225) { // 3:45 = 225 seconds
                this.currentTime += 1;
                const progress = (this.currentTime / 225) * 100;
                document.getElementById('progress-fill').style.width = `${progress}%`;
                
                const minutes = Math.floor(this.currentTime / 60);
                const seconds = this.currentTime % 60;
                document.getElementById('current-time').textContent = 
                    `${minutes}:${seconds.toString().padStart(2, '0')}`;
            } else {
                this.completeAudioPlayback();
            }
        }, 1000);
    }

    stopProgressSimulation() {
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
            this.progressInterval = null;
        }
    }

    completeAudioPlayback() {
        this.stopProgressSimulation();
        this.isPlaying = false;
        document.getElementById('play-icon').textContent = '▶️';
        document.getElementById('audio-visualizer').style.display = 'none';
        this.showNotification('✅ Audio completed', 'success');
    }

    retryListening() {
        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        this.listenCount = 0;
        this.selectedAnswer = undefined;
        
        document.getElementById('results-modal').classList.add('hidden');
        this.displayCurrentAudio();
        
        // Reset audio player
        this.currentTime = 0;
        document.getElementById('progress-fill').style.width = '0%';
        document.getElementById('current-time').textContent = '0:00';
        this.isPlaying = false;
        document.getElementById('play-icon').textContent = '▶️';
        document.getElementById('audio-visualizer').style.display = 'none';
    }

    nextAudio() {
        if (this.currentAudio < this.audios.length - 1) {
            this.currentAudio++;
            this.currentQuestion = 0;
            this.answers = [];
            this.score = 0;
            this.listenCount = 0;
            this.selectedAnswer = undefined;
            
            document.getElementById('results-modal').classList.add('hidden');
            this.displayCurrentAudio();
            
            // Reset audio player
            this.currentTime = 0;
            document.getElementById('progress-fill').style.width = '0%';
            document.getElementById('current-time').textContent = '0:00';
            this.isPlaying = false;
            document.getElementById('play-icon').textContent = '▶️';
            document.getElementById('audio-visualizer').style.display = 'none';
        } else {
            alert('🎉 Congratulations! You have completed all listening exercises for this unit!');
        }
    }

    updateUI() {
        const unitData = this.audioData[this.currentUnit];
        if (!unitData) return;
        
        document.getElementById('current-unit').textContent = this.currentUnit;
        document.getElementById('current-unit-title').textContent = this.getUnitTitle(this.currentUnit);
        document.getElementById('total-audios').textContent = unitData.length;
    }

    getUnitTitle(unitId) {
        const titles = {
            1: 'Family Life',
            2: 'Environment',
            3: 'Music',
            4: 'Community Service',
            5: 'Inventions',
            6: 'Gender Equality',
            7: 'International Organizations',
            8: 'E-Learning',
            9: 'Environmental Protection',
            10: 'Ecotourism'
        };
        return titles[unitId] || 'Unknown Unit';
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

    saveProgress() {
        const progress = {
            unit: this.currentUnit,
            audio: this.currentAudio,
            score: this.score,
            answers: this.answers,
            listenCount: this.listenCount,
            completedAt: new Date().toISOString()
        };
        
        localStorage.setItem(`listeningProgress_${this.currentUnit}_${this.currentAudio}`, JSON.stringify(progress));
    }

    setupEventListeners() {
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key >= '1' && e.key <= '4') {
                const optionIndex = parseInt(e.key) - 1;
                this.selectAnswer(optionIndex);
            } else if (e.key === 'Enter') {
                const checkBtn = document.getElementById('check-btn');
                if (!checkBtn.disabled) {
                    this.checkAnswer();
                } else {
                    this.nextQuestion();
                }
            } else if (e.key === ' ') {
                e.preventDefault();
                this.togglePlay();
            } else if (e.key === 'r' || e.key === 'R') {
                this.replayAudio();
            } else if (e.key === 'ArrowLeft') {
                this.previousQuestion();
            } else if (e.key === 'ArrowRight') {
                this.nextQuestion();
            }
        });
    }
}

// Global functions for UI interactions
function togglePlay() {
    listeningApp.togglePlay();
}

function selectAnswer(optionIndex) {
    listeningApp.selectAnswer(optionIndex);
}

function checkAnswer() {
    listeningApp.checkAnswer();
}

function nextQuestion() {
    listeningApp.nextQuestion();
}

function previousQuestion() {
    listeningApp.previousQuestion();
}

function replayAudio() {
    listeningApp.replayAudio();
}

function adjustVolume(value) {
    listeningApp.adjustVolume(value);
}

function changeSpeed(speed) {
    listeningApp.changeSpeed(speed);
}

function toggleTranscript() {
    listeningApp.toggleTranscript();
}

function playSection() {
    listeningApp.playSection();
}

function playFromTime(seconds) {
    listeningApp.playFromTime(seconds);
}

function retryListening() {
    listeningApp.retryListening();
}

function nextAudio() {
    listeningApp.nextAudio();
}

// Initialize the listening app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.listeningApp = new ListeningApp();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ListeningApp;
}