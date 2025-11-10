// Reading Comprehension System
class ReadingApp {
    constructor() {
        this.currentUnit = parseInt(localStorage.getItem('selectedUnit')) || 1;
        this.currentPassage = 0;
        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        this.startTime = Date.now();
        this.timerInterval = null;
        this.highlightEnabled = false;
        this.passages = [];
        
        this.init();
    }

    init() {
        this.initializePassages();
        this.loadCurrentUnit();
        this.setupEventListeners();
        this.startTimer();
        this.displayCurrentPassage();
    }

    initializePassages() {
        this.passages = {
            1: [
                {
                    title: "Modern Family Dynamics",
                    type: "TOEFL-style",
                    wordCount: 450,
                    estimatedTime: 5,
                    passage: `In contemporary society, the concept of family has undergone significant transformation. Traditional nuclear families, once considered the standard model, now coexist with various family structures including single-parent households, blended families, and multigenerational homes. This evolution reflects broader social changes and challenges conventional definitions of family life.

                    The rise of dual-income households has fundamentally altered family dynamics. Both parents pursuing careers while raising children has become increasingly common, particularly in urban areas. This shift has necessitated new approaches to childcare, with many families relying on daycare centers, after-school programs, or support from extended family members. The challenge of balancing professional responsibilities with parenting duties has sparked ongoing debates about work-life balance and gender roles within the family.

                    Technology has also played a crucial role in reshaping family relationships. While digital devices have enabled families to stay connected across distances, they have also introduced new challenges. The phenomenon of "technoference" - where technology interrupts face-to-face interactions - has become a concern for many families. Parents and children alike struggle with screen time management, leading to the need for establishing digital boundaries within the household.

                    Communication patterns within families have evolved significantly. Modern families often emphasize open dialogue and emotional expression, contrasting with more traditional hierarchical structures where parental authority was rarely questioned. This shift has been influenced by psychological research highlighting the importance of emotional intelligence and effective communication in maintaining healthy family relationships.

                    Economic factors continue to influence family structures and decisions. The rising cost of living, particularly in major cities, has led many young adults to delay marriage and family formation. Additionally, economic uncertainty has prompted some families to embrace multigenerational living arrangements as a practical solution to housing costs and childcare needs.

                    Cultural diversity has enriched family traditions and practices in many societies. Intercultural marriages have introduced new customs and perspectives, creating unique family traditions that blend different cultural backgrounds. This diversity has also highlighted the importance of cultural sensitivity and adaptation in family relationships.

                    The role of extended family has been redefined in many modern societies. While geographical mobility has sometimes reduced daily interaction with grandparents, aunts, and uncles, many families maintain strong connections through regular visits, video calls, and shared celebrations. The concept of "chosen family" - close friends who function as family members - has also gained recognition, particularly in urban environments.

                    Education and parenting approaches have become increasingly sophisticated. Modern parents often research child development theories and seek professional guidance on parenting techniques. This has led to more intentional parenting practices but has also created pressure to achieve parenting "perfection." The abundance of information available through digital media has both empowered and overwhelmed many parents.

                    Looking ahead, family structures will likely continue to evolve in response to technological advances, economic changes, and shifting social values. The definition of family may become even more inclusive, recognizing diverse relationship models and living arrangements. What remains constant is the fundamental human need for connection, support, and belonging that families provide, regardless of their specific structure or composition.`,
                    
                    vocabulary: [
                        { word: 'contemporary', vietnamese: 'đương đại', definition: 'belonging to the present time' },
                        { word: 'transformation', vietnamese: 'sự biến đổi', definition: 'a complete change in appearance or character' },
                        { word: 'nuclear families', vietnamese: 'gia đình hạt nhân', definition: 'family consisting of parents and children only' },
                        { word: 'multigenerational', vietnamese: 'nhiều thế hệ', definition: 'involving several generations' },
                        { word: 'dual-income', vietnamese: 'hai thu nhập', definition: 'both partners earning money' },
                        { word: 'technoference', vietnamese: 'sự can thiệp công nghệ', definition: 'technology interrupting personal interactions' },
                        { word: 'hierarchical', vietnamese: 'có thứ bậc', definition: 'arranged in order of rank' },
                        { word: 'emotional intelligence', vietnamese: 'trí tuệ cảm xúc', definition: 'ability to understand and manage emotions' }
                    ],
                    
                    questions: [
                        {
                            type: 'multiple-choice',
                            question: 'What is the main idea of the passage?',
                            options: [
                                'Technology is destroying family relationships',
                                'Family structures have evolved significantly in modern society',
                                'Traditional families are better than modern ones',
                                'Economic factors are the only influence on family dynamics'
                            ],
                            correct: 1,
                            explanation: 'The passage discusses how family structures and dynamics have changed in contemporary society, covering various aspects including technology, economics, and cultural diversity.'
                        },
                        {
                            type: 'multiple-choice',
                            question: 'According to the passage, what has caused the rise of dual-income households?',
                            options: [
                                'Government policies requiring both parents to work',
                                'The desire for more material possessions',
                                'Economic necessity and changing social norms',
                                'Lack of available childcare options'
                            ],
                            correct: 2,
                            explanation: 'The passage mentions that both parents pursuing careers has become increasingly common, particularly in urban areas, reflecting economic needs and changing social norms.'
                        },
                        {
                            type: 'multiple-choice',
                            question: 'What does the term "technoference" refer to?',
                            options: [
                                'Technology improving family communication',
                                'Technology helping with household tasks',
                                'Technology interrupting face-to-face interactions',
                                'Technology making families more efficient'
                            ],
                            correct: 2,
                            explanation: 'The passage defines "technoference" as technology interrupting face-to-face interactions, which has become a concern for many families.'
                        },
                        {
                            type: 'multiple-choice',
                            question: 'How have communication patterns in families changed?',
                            options: [
                                'They have become more hierarchical',
                                'They emphasize open dialogue and emotional expression',
                                'They rely more on written communication',
                                'They have become less important'
                            ],
                            correct: 1,
                            explanation: 'The passage states that modern families often emphasize open dialogue and emotional expression, contrasting with traditional hierarchical structures.'
                        },
                        {
                            type: 'multiple-choice',
                            question: 'What is one reason mentioned for multigenerational living arrangements?',
                            options: [
                                'Cultural traditions requiring it',
                                'Economic uncertainty and housing costs',
                                'Lack of available housing',
                                'Government mandates'
                            ],
                            correct: 1,
                            explanation: 'The passage mentions that economic uncertainty and rising housing costs have prompted some families to embrace multigenerational living arrangements.'
                        },
                        {
                            type: 'multiple-choice',
                            question: 'What does the author suggest about the future of family structures?',
                            options: [
                                'They will return to traditional models',
                                'They will become completely digital',
                                'They will continue to evolve and become more inclusive',
                                'They will disappear entirely'
                            ],
                            correct: 2,
                            explanation: 'The passage concludes that family structures will likely continue to evolve and become even more inclusive, recognizing diverse relationship models.'
                        },
                        {
                            type: 'multiple-choice',
                            question: 'What constant factor about families does the author mention?',
                            options: [
                                'The need for traditional structures',
                                'The importance of geographical proximity',
                                'The fundamental human need for connection and support',
                                'The requirement for blood relationships'
                            ],
                            correct: 2,
                            explanation: 'The passage concludes by stating that what remains constant is the fundamental human need for connection, support, and belonging that families provide.'
                        }
                    ]
                },
                {
                    title: "Cloze Test: Family Relationships",
                    type: "cloze",
                    wordCount: 280,
                    estimatedTime: 3,
                    passage: `Family relationships are among the most (1)___ aspects of human life. In many cultures, the family serves as the primary (2)___ of social support and identity. Modern families face numerous challenges, including busy schedules, financial (3)___, and the need to balance work and family life.

                    Effective communication is (4)___ to maintaining healthy family relationships. When family members express their thoughts and feelings openly, they build stronger (5)___ and resolve conflicts more easily. Regular family activities, such as shared meals or weekend outings, help strengthen these (6)___.

                    The role of parents has evolved significantly over time. Today's parents often strive to be more (7)___ and supportive rather than authoritarian. This approach encourages children to develop independence while still providing necessary guidance and (8)___.`,
                    
                    blanks: [
                        { options: ['important', 'difficult', 'expensive', 'dangerous'], correct: 0 },
                        { options: ['source', 'problem', 'result', 'cause'], correct: 0 },
                        { options: ['success', 'pressure', 'happiness', 'freedom'], correct: 1 },
                        { options: ['harmful', 'similar', 'essential', 'different'], correct: 2 },
                        { options: ['walls', 'connections', 'differences', 'problems'], correct: 1 },
                        { options: ['buildings', 'relationships', 'schedules', 'activities'], correct: 1 },
                        { options: ['strict', 'friendly', 'authoritative', 'permissive'], correct: 3 },
                        { options: ['punishment', 'structure', 'freedom', 'confusion'], correct: 1 }
                    ]
                }
            ],
            2: [
                {
                    title: "Environmental Conservation",
                    type: "TOEFL-style",
                    wordCount: 520,
                    estimatedTime: 6,
                    passage: `Environmental conservation has become one of the most pressing issues of our time. As global populations continue to grow and industrialization spreads, the natural world faces unprecedented threats. Climate change, pollution, habitat destruction, and species extinction are no longer distant concerns but immediate realities that demand urgent action.

                    The concept of conservation has evolved significantly over the past century. Early conservation efforts focused primarily on preserving scenic landscapes and protecting individual species. However, modern conservation science recognizes the interconnectedness of ecosystems and the importance of maintaining biodiversity. Scientists now understand that protecting entire ecosystems is often more effective than focusing on single species.

                    One of the most significant challenges in conservation is balancing human needs with environmental protection. Many conservation programs now work to involve local communities in their efforts, recognizing that sustainable conservation requires the support and participation of those who live closest to natural resources. This community-based approach has shown promising results in various parts of the world.

                    Technology is playing an increasingly important role in conservation efforts. Satellite imagery helps monitor deforestation and track wildlife populations. DNA analysis aids in identifying endangered species and combating illegal wildlife trade. Social media and digital platforms have made it easier to raise awareness and mobilize public support for conservation causes.

                    Economic incentives have also become crucial tools in conservation. Programs that provide financial benefits to communities for protecting natural resources have proven effective in many regions. Ecotourism, when properly managed, can provide sustainable income while encouraging conservation. Carbon credit programs offer financial rewards for reducing greenhouse gas emissions and protecting forests.

                    Despite these advances, significant challenges remain. Political will, funding limitations, and competing economic interests often hinder conservation efforts. Climate change continues to accelerate, threatening to undo decades of conservation work. The illegal wildlife trade remains a multi-billion dollar industry that decimates animal populations.

                    Education and awareness are fundamental to long-term conservation success. When people understand the importance of biodiversity and the consequences of environmental degradation, they are more likely to support conservation efforts and make environmentally conscious choices in their daily lives.

                    Looking forward, the future of environmental conservation will likely depend on our ability to develop innovative solutions that address both environmental and human needs. This may include developing sustainable technologies, creating new economic models that value natural resources, and fostering international cooperation to address global environmental challenges.

                    The urgency of environmental conservation cannot be overstated. Every year, species disappear forever, forests are cleared, and ecosystems are degraded. The choices we make today will determine the kind of world future generations inherit. While the challenges are immense, the growing awareness and commitment to conservation offer hope that positive change is possible.`,
                    
                    vocabulary: [
                        { word: 'conservation', vietnamese: 'sự bảo tồn', definition: 'protection of natural things' },
                        { word: 'pressing', vietnamese: 'cấp bách', definition: 'needing immediate attention' },
                        { word: 'unprecedented', vietnamese: 'chưa từng có', definition: 'never having happened before' },
                        { word: 'biodiversity', vietnamese: 'đa dạng sinh học', definition: 'variety of plant and animal life' },
                        { word: 'ecosystems', vietnamese: 'hệ sinh thái', definition: 'communities of living things and their environment' },
                        { word: 'sustainable', vietnamese: 'bền vững', definition: 'able to continue without harm' },
                        { word: 'degradation', vietnamese: 'sự suy thoái', definition: 'process of becoming worse' },
                        { word: 'incentives', vietnamese: 'động cơ khuyến khích', definition: 'things that encourage people to do something' }
                    ],
                    
                    questions: [
                        {
                            type: 'multiple-choice',
                            question: 'What is the main focus of the passage?',
                            options: [
                                'The history of environmental conservation',
                                'Current challenges and approaches in environmental conservation',
                                'The economic benefits of conservation',
                                'The failure of conservation efforts'
                            ],
                            correct: 1,
                            explanation: 'The passage discusses both the challenges facing environmental conservation and various approaches being used to address these challenges.'
                        },
                        {
                            type: 'multiple-choice',
                            question: 'How has the approach to conservation changed over time?',
                            options: [
                                'It now focuses only on individual species',
                                'It has become less scientific',
                                'It now recognizes the importance of entire ecosystems',
                                'It no longer involves local communities'
                            ],
                            correct: 2,
                            explanation: 'The passage states that modern conservation science recognizes the interconnectedness of ecosystems and focuses on protecting entire ecosystems rather than just individual species.'
                        },
                        {
                            type: 'multiple-choice',
                            question: 'What role does technology play in modern conservation?',
                            options: [
                                'It has replaced the need for human involvement',
                                'It helps monitor and track environmental changes',
                                'It is too expensive to be useful',
                                'It only helps with fundraising'
                            ],
                            correct: 1,
                            explanation: 'The passage mentions that technology helps monitor deforestation, track wildlife populations, and combat illegal wildlife trade through various tools and methods.'
                        },
                        {
                            type: 'multiple-choice',
                            question: 'Why are economic incentives important in conservation?',
                            options: [
                                'They make conservation more profitable than destruction',
                                'They are the only effective conservation tool',
                                'They provide financial benefits for protecting resources',
                                'They eliminate the need for government involvement'
                            ],
                            correct: 2,
                            explanation: 'The passage explains that programs providing financial benefits to communities for protecting natural resources have proven effective in many regions.'
                        },
                        {
                            type: 'multiple-choice',
                            question: 'What is one major challenge mentioned for conservation efforts?',
                            options: [
                                'Lack of scientific knowledge',
                                'Too much funding available',
                                'Political will and funding limitations',
                                'Public opposition to conservation'
                            ],
                            correct: 2,
                            explanation: 'The passage mentions that political will, funding limitations, and competing economic interests often hinder conservation efforts.'
                        },
                        {
                            type: 'multiple-choice',
                            question: 'How does the author view the future of conservation?',
                            options: [
                                'It is hopeless due to current challenges',
                                'It depends on developing innovative solutions',
                                'It will rely solely on technology',
                                'It requires returning to traditional methods'
                            ],
                            correct: 1,
                            explanation: 'The passage suggests that the future of conservation depends on developing innovative solutions that address both environmental and human needs.'
                        },
                        {
                            type: 'multiple-choice',
                            question: 'What does the author emphasize as fundamental to conservation success?',
                            options: [
                                'Government regulation',
                                'International agreements',
                                'Education and awareness',
                                'Economic development'
                            ],
                            correct: 2,
                            explanation: 'The passage states that education and awareness are fundamental to long-term conservation success, as they lead to greater public support and environmentally conscious choices.'
                        }
                    ]
                }
            ]
        };
    }

    loadCurrentUnit() {
        const unitPassages = this.passages[this.currentUnit];
        if (!unitPassages) {
            this.currentUnit = 1;
            this.loadCurrentUnit();
            return;
        }
        
        this.currentPassage = 0;
        this.passageData = unitPassages;
        this.updateUI();
    }

    displayCurrentPassage() {
        const passage = this.passageData[this.currentPassage];
        if (!passage) return;

        // Update passage header
        document.getElementById('passage-title').textContent = passage.title;
        document.getElementById('word-count').textContent = passage.wordCount;
        document.getElementById('question-count').textContent = passage.questions.length;

        // Display passage
        if (passage.type === 'cloze') {
            this.displayClozePassage(passage);
        } else {
            this.displayTOEFLPassage(passage);
        }

        // Initialize questions
        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        this.displayCurrentQuestion();
        this.updateQuestionNavigation();
    }

    displayTOEFLPassage(passage) {
        const passageElement = document.getElementById('passage-text');
        passageElement.innerHTML = passage.passage
            .split('\n')
            .map(paragraph => `<p class="mb-4">${paragraph.trim()}</p>`)
            .join('');

        // Add highlighting functionality
        if (this.highlightEnabled) {
            this.addHighlighting(passageElement);
        }
    }

    displayClozePassage(passage) {
        const passageElement = document.getElementById('passage-text');
        let clozeText = passage.passage;
        
        // Replace blanks with interactive elements
        passage.blanks.forEach((blank, index) => {
            clozeText = clozeText.replace(`(${index + 1})___`, 
                `<span class="cloze-blank" data-blank="${index}" onclick="selectClozeBlank(${index})">______</span>`
            );
        });

        passageElement.innerHTML = clozeText
            .split('\n')
            .map(paragraph => `<p class="mb-4">${paragraph.trim()}</p>`)
            .join('');
    }

    addHighlighting(element) {
        const text = element.innerHTML;
        const words = text.split(/(\s+)/);
        
        element.innerHTML = words.map(word => {
            if (word.trim() && !word.includes('<')) {
                return `<span class="highlight" onclick="toggleHighlight(this)">${word}</span>`;
            }
            return word;
        }).join('');
    }

    displayCurrentQuestion() {
        const passage = this.passageData[this.currentPassage];
        const question = passage.questions[this.currentQuestion];
        if (!question) {
            this.completePassage();
            return;
        }

        // Update question info
        document.getElementById('current-question-num').textContent = this.currentQuestion + 1;
        document.getElementById('question-text').textContent = question.question;

        if (passage.type === 'cloze') {
            this.displayClozeQuestion(question);
        } else {
            this.displayMultipleChoiceQuestion(question);
        }

        this.updateProgress();
        this.updateNavigationButtons();
    }

    displayMultipleChoiceQuestion(question) {
        document.getElementById('question-options').classList.remove('hidden');
        document.getElementById('cloze-options').classList.add('hidden');

        const optionsContainer = document.getElementById('question-options');
        optionsContainer.innerHTML = question.options.map((option, index) => `
            <div class="question-option p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 transition-colors" 
                 onclick="selectAnswer(${index})" data-option="${index}">
                <div class="flex items-center">
                    <div class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3 font-semibold text-sm">
                        ${String.fromCharCode(65 + index)}
                    </div>
                    <span class="text-gray-800">${option}</span>
                </div>
            </div>
        `).join('');
    }

    displayClozeQuestion(question) {
        document.getElementById('question-options').classList.add('hidden');
        document.getElementById('cloze-options').classList.remove('hidden');

        const passage = this.passageData[this.currentPassage];
        const blank = passage.blanks[this.currentQuestion];
        
        const optionsContainer = document.getElementById('cloze-word-options');
        optionsContainer.innerHTML = blank.options.map((option, index) => `
            <div class="cloze-option p-3 border border-gray-200 rounded-lg text-center cursor-pointer hover:bg-blue-50 transition-colors" 
                 onclick="selectClozeAnswer(${index})" data-option="${index}">
                ${option}
            </div>
        `).join('');
    }

    selectAnswer(optionIndex) {
        // Remove previous selections
        document.querySelectorAll('.question-option').forEach(option => {
            option.classList.remove('border-blue-500', 'bg-blue-50');
        });

        // Highlight selected option
        const selectedOption = document.querySelector(`[data-option="${optionIndex}"]`);
        selectedOption.classList.add('border-blue-500', 'bg-blue-50');

        // Store answer
        this.selectedAnswer = optionIndex;
        document.getElementById('check-btn').disabled = false;
    }

    selectClozeAnswer(optionIndex) {
        // Remove previous selections
        document.querySelectorAll('.cloze-option').forEach(option => {
            option.classList.remove('cloze-selected');
        });

        // Highlight selected option
        const selectedOption = document.querySelector(`[data-option="${optionIndex}"]`);
        selectedOption.classList.add('cloze-selected');

        // Update the blank in the passage
        const passage = this.passageData[this.currentPassage];
        const blank = passage.blanks[this.currentQuestion];
        const blankElement = document.querySelector(`[data-blank="${this.currentQuestion}"]`);
        blankElement.textContent = blank.options[optionIndex];
        blankElement.classList.add('selected');

        // Store answer
        this.selectedAnswer = optionIndex;
        document.getElementById('check-btn').disabled = false;
    }

    selectClozeBlank(blankIndex) {
        this.currentQuestion = blankIndex;
        this.displayCurrentQuestion();
    }

    checkAnswer() {
        if (this.selectedAnswer === undefined) return;

        const passage = this.passageData[this.currentPassage];
        const question = passage.questions[this.currentQuestion];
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
        this.showAnswerFeedback(isCorrect, question);

        // Update styling
        if (passage.type === 'cloze') {
            this.updateClozeStyling(isCorrect, question);
        } else {
            this.updateQuestionStyling(isCorrect, question);
        }

        this.updateProgress();
        this.updateNavigationButtons();
        this.selectedAnswer = undefined;
    }

    showAnswerFeedback(isCorrect, question) {
        // Simple feedback - could be enhanced with modal or inline messages
        if (isCorrect) {
            this.showNotification('✅ Correct!', 'success');
        } else {
            this.showNotification(`❌ Incorrect. ${question.explanation}`, 'error');
        }
    }

    updateQuestionStyling(isCorrect, question) {
        document.querySelectorAll('.question-option').forEach((option, index) => {
            if (index === question.correct) {
                option.classList.add('correct');
            } else if (index === this.selectedAnswer && !isCorrect) {
                option.classList.add('incorrect');
            }
            option.style.pointerEvents = 'none';
        });
    }

    updateClozeStyling(isCorrect, question) {
        const blankElement = document.querySelector(`[data-blank="${this.currentQuestion}"]`);
        if (isCorrect) {
            blankElement.classList.add('correct');
        } else {
            blankElement.classList.add('incorrect');
        }

        document.querySelectorAll('.cloze-option').forEach((option, index) => {
            option.style.pointerEvents = 'none';
            if (index === question.correct) {
                option.classList.add('correct');
            } else if (index === this.selectedAnswer && !isCorrect) {
                option.classList.add('incorrect');
            }
        });
    }

    updateProgress() {
        const passage = this.passageData[this.currentPassage];
        const answeredCount = this.answers.filter(answer => answer !== undefined).length;
        const progress = (answeredCount / passage.questions.length) * 100;
        
        document.getElementById('reading-progress-bar').style.width = `${progress}%`;
        document.getElementById('progress-text').textContent = `${Math.round(progress)}% complete`;
        document.getElementById('answered-count').textContent = `${answeredCount}/${passage.questions.length}`;
        document.getElementById('correct-count').textContent = this.score;
    }

    updateQuestionNavigation() {
        const passage = this.passageData[this.currentPassage];
        const navigationContainer = document.getElementById('question-navigation');
        
        navigationContainer.innerHTML = passage.questions.map((_, index) => {
            const isAnswered = this.answers[index] !== undefined;
            const isCurrent = index === this.currentQuestion;
            const isCorrect = isAnswered && this.answers[index].correct;
            
            let classes = 'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium cursor-pointer transition-colors ';
            
            if (isCurrent) {
                classes += 'bg-blue-500 text-white ';
            } else if (isAnswered) {
                classes += isCorrect ? 'bg-green-500 text-white ' : 'bg-red-500 text-white ';
            } else {
                classes += 'bg-gray-200 text-gray-700 hover:bg-gray-300 ';
            }
            
            return `<div class="${classes}" onclick="goToQuestion(${index})">${index + 1}</div>`;
        }).join('');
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
        if (this.currentQuestion < this.passageData[this.currentPassage].questions.length - 1) {
            this.currentQuestion++;
            this.displayCurrentQuestion();
            this.updateQuestionNavigation();
        } else {
            this.completePassage();
        }
    }

    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.displayCurrentQuestion();
            this.updateQuestionNavigation();
        }
    }

    goToQuestion(questionIndex) {
        this.currentQuestion = questionIndex;
        this.displayCurrentQuestion();
        this.updateQuestionNavigation();
    }

    completePassage() {
        const passage = this.passageData[this.currentPassage];
        const accuracy = Math.round((this.score / passage.questions.length) * 100);
        const timeSpent = Math.round((Date.now() - this.startTime) / 1000);

        // Show results modal
        this.showResults(accuracy, timeSpent);

        // Save progress
        this.saveProgress();
    }

    showResults(accuracy, timeSpent) {
        const modal = document.getElementById('results-modal');
        document.getElementById('final-score').textContent = `${accuracy}%`;
        document.getElementById('correct-answers').textContent = this.score;
        document.getElementById('time-spent').textContent = this.formatTime(timeSpent);

        // Choose appropriate icon
        const icon = document.getElementById('results-icon');
        if (accuracy >= 90) icon.textContent = '🏆';
        else if (accuracy >= 70) icon.textContent = '🎉';
        else if (accuracy >= 50) icon.textContent = '👍';
        else icon.textContent = '💪';

        modal.classList.remove('hidden');
    }

    startTimer() {
        this.timerInterval = setInterval(() => {
            const elapsed = Math.round((Date.now() - this.startTime) / 1000);
            document.getElementById('reading-timer').textContent = this.formatTime(elapsed);
            document.getElementById('session-time').textContent = this.formatTime(elapsed);
        }, 1000);
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    toggleHighlights() {
        this.highlightEnabled = !this.highlightEnabled;
        const btn = document.querySelector('[onclick="toggleHighlights()"]');
        
        if (this.highlightEnabled) {
            btn.classList.add('bg-blue-200');
            this.addHighlighting(document.getElementById('passage-text'));
        } else {
            btn.classList.remove('bg-blue-200');
            // Remove highlighting (would need to re-render passage)
            this.displayCurrentPassage();
        }
    }

    toggleHighlight(element) {
        element.classList.toggle('bg-yellow-300');
    }

    showVocabulary() {
        const passage = this.passageData[this.currentPassage];
        const modal = document.getElementById('vocabulary-modal');
        const content = document.getElementById('vocabulary-content');
        
        content.innerHTML = passage.vocabulary.map(item => `
            <div class="mb-4 p-4 bg-gray-50 rounded-lg">
                <div class="font-semibold text-gray-800 mb-1">${item.word}</div>
                <div class="text-sm text-gray-600 mb-1">${item.vietnamese}</div>
                <div class="text-sm text-gray-700">${item.definition}</div>
            </div>
        `).join('');
        
        modal.classList.remove('hidden');
    }

    closeVocabularyModal() {
        document.getElementById('vocabulary-modal').classList.add('hidden');
    }

    toggleTimer() {
        const btn = document.querySelector('[onclick="toggleTimer()"]');
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
            btn.classList.add('bg-purple-200');
        } else {
            this.startTimer();
            btn.classList.remove('bg-purple-200');
        }
    }

    showTranscript() {
        // For reading exercises, this would show the full text for reference
        alert('📄 Transcript feature - Full passage text is already visible above.');
    }

    showNotification(message, type = 'info') {
        // Simple notification system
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

    retryPassage() {
        this.currentQuestion = 0;
        this.answers = [];
        this.score = 0;
        this.selectedAnswer = undefined;
        this.startTime = Date.now();
        
        document.getElementById('results-modal').classList.add('hidden');
        this.displayCurrentPassage();
    }

    nextPassage() {
        if (this.currentPassage < this.passageData.length - 1) {
            this.currentPassage++;
            this.currentQuestion = 0;
            this.answers = [];
            this.score = 0;
            this.selectedAnswer = undefined;
            this.startTime = Date.now();
            
            document.getElementById('results-modal').classList.add('hidden');
            this.displayCurrentPassage();
        } else {
            alert('🎉 Congratulations! You have completed all reading passages for this unit!');
        }
    }

    updateUI() {
        const unitPassages = this.passages[this.currentUnit];
        if (!unitPassages) return;
        
        document.getElementById('current-unit').textContent = this.currentUnit;
        document.getElementById('current-unit-title').textContent = this.getUnitTitle(this.currentUnit);
        document.getElementById('total-passages').textContent = unitPassages.length;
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

    saveProgress() {
        const progress = {
            unit: this.currentUnit,
            passage: this.currentPassage,
            score: this.score,
            answers: this.answers,
            timeSpent: Math.round((Date.now() - this.startTime) / 1000),
            completedAt: new Date().toISOString()
        };
        
        localStorage.setItem(`readingProgress_${this.currentUnit}_${this.currentPassage}`, JSON.stringify(progress));
    }

    setupEventListeners() {
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key >= '1' && e.key <= '4') {
                const optionIndex = parseInt(e.key) - 1;
                if (this.passageData[this.currentPassage].type === 'cloze') {
                    this.selectClozeAnswer(optionIndex);
                } else {
                    this.selectAnswer(optionIndex);
                }
            } else if (e.key === 'Enter') {
                const checkBtn = document.getElementById('check-btn');
                if (!checkBtn.disabled) {
                    this.checkAnswer();
                } else {
                    this.nextQuestion();
                }
            } else if (e.key === 'ArrowLeft') {
                this.previousQuestion();
            } else if (e.key === 'ArrowRight') {
                this.nextQuestion();
            } else if (e.key === 'h' || e.key === 'H') {
                this.showHint();
            }
        });
    }
}

// Global functions for UI interactions
function selectAnswer(optionIndex) {
    readingApp.selectAnswer(optionIndex);
}

function selectClozeAnswer(optionIndex) {
    readingApp.selectClozeAnswer(optionIndex);
}

function selectClozeBlank(blankIndex) {
    readingApp.selectClozeBlank(blankIndex);
}

function checkAnswer() {
    readingApp.checkAnswer();
}

function nextQuestion() {
    readingApp.nextQuestion();
}

function previousQuestion() {
    readingApp.previousQuestion();
}

function goToQuestion(questionIndex) {
    readingApp.goToQuestion(questionIndex);
}

function showHint() {
    readingApp.showNotification('💡 Read the question carefully and look for keywords in the passage.', 'info');
}

function toggleHighlights() {
    readingApp.toggleHighlights();
}

function showVocabulary() {
    readingApp.showVocabulary();
}

function closeVocabularyModal() {
    readingApp.closeVocabularyModal();
}

function toggleTimer() {
    readingApp.toggleTimer();
}

function showTranscript() {
    readingApp.showTranscript();
}

function toggleHighlight(element) {
    readingApp.toggleHighlight(element);
}

function retryPassage() {
    readingApp.retryPassage();
}

function nextPassage() {
    readingApp.nextPassage();
}

// Initialize the reading app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.readingApp = new ReadingApp();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ReadingApp;
}