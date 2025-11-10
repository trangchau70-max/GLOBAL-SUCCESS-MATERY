// Vocabulary Learning System
class VocabularyApp {
    constructor() {
        this.currentUnit = parseInt(localStorage.getItem('selectedUnit')) || 1;
        this.currentCardIndex = 0;
        this.isFlipped = false;
        this.autoPlayEnabled = false;
        this.autoPlayInterval = null;
        this.difficultWords = JSON.parse(localStorage.getItem('difficultWords')) || [];
        this.learnedWords = JSON.parse(localStorage.getItem('learnedWords')) || [];
        this.studySession = {
            startTime: Date.now(),
            cardsStudied: 0,
            correctAnswers: 0
        };
        
        this.init();
    }

    init() {
        this.initializeUnits();
        this.loadCurrentUnit();
        this.setupEventListeners();
        this.updateUI();
        this.startStudySession();
    }

    initializeUnits() {
        this.units = {
            1: {
                title: 'Family Life',
                words: [
                    {
                        english: 'generation',
                        vietnamese: 'thế hệ',
                        type: 'noun',
                        definition: 'all the people of about the same age within a society or within a particular family',
                        example: 'There is a generation gap between my parents and me.',
                        difficulty: 'medium',
                        icon: '👨‍👩‍👧‍👦'
                    },
                    {
                        english: 'household',
                        vietnamese: 'hộ gia đình',
                        type: 'noun',
                        definition: 'a house or apartment and the people who live in it',
                        example: 'Our household consists of five people.',
                        difficulty: 'easy',
                        icon: '🏠'
                    },
                    {
                        english: 'relationship',
                        vietnamese: 'mối quan hệ',
                        type: 'noun',
                        definition: 'the way two or more people or things are connected',
                        example: 'Good communication is key to a healthy relationship.',
                        difficulty: 'easy',
                        icon: '💕'
                    },
                    {
                        english: 'responsibility',
                        vietnamese: 'trách nhiệm',
                        type: 'noun',
                        definition: 'a duty to deal with or take care of something',
                        example: 'Children should learn responsibility from a young age.',
                        difficulty: 'medium',
                        icon: '📋'
                    },
                    {
                        english: 'support',
                        vietnamese: 'hỗ trợ',
                        type: 'verb',
                        definition: 'to help someone by giving encouragement or practical help',
                        example: 'My family always supports my decisions.',
                        difficulty: 'easy',
                        icon: '🤝'
                    },
                    {
                        english: 'communicate',
                        vietnamese: 'giao tiếp',
                        type: 'verb',
                        definition: 'to exchange information or ideas with others',
                        example: 'We need to communicate better as a family.',
                        difficulty: 'medium',
                        icon: '💬'
                    },
                    {
                        english: 'tradition',
                        vietnamese: 'truyền thống',
                        type: 'noun',
                        definition: 'a belief or custom passed down through generations',
                        example: 'Our family tradition is to have dinner together every Sunday.',
                        difficulty: 'easy',
                        icon: '🏮'
                    },
                    {
                        english: 'ancestor',
                        vietnamese: 'tổ tiên',
                        type: 'noun',
                        definition: 'a person from whom you are descended',
                        example: 'My ancestors came from a small village in Vietnam.',
                        difficulty: 'hard',
                        icon: '🧓'
                    },
                    {
                        english: 'sibling',
                        vietnamese: 'anh chị em ruột',
                        type: 'noun',
                        definition: 'a brother or sister',
                        example: 'I have three siblings: two brothers and one sister.',
                        difficulty: 'medium',
                        icon: '👥'
                    },
                    {
                        english: 'extended family',
                        vietnamese: 'đại gia đình',
                        type: 'noun',
                        definition: 'family members beyond the immediate family',
                        example: 'During Tet, our extended family gathers at our grandparents house.',
                        difficulty: 'medium',
                        icon: '👨‍👩‍👧‍👦'
                    },
                    {
                        english: 'upbringing',
                        vietnamese: 'sự nuôi dạy',
                        type: 'noun',
                        definition: 'the way a child is raised by their parents',
                        example: 'My upbringing taught me to respect elders.',
                        difficulty: 'hard',
                        icon: '👶'
                    },
                    {
                        english: 'bond',
                        vietnamese: 'sự gắn bó',
                        type: 'noun',
                        definition: 'a close connection between people',
                        example: 'The bond between family members is very strong.',
                        difficulty: 'medium',
                        icon: '🔗'
                    },
                    {
                        english: 'heritage',
                        vietnamese: 'di sản',
                        type: 'noun',
                        definition: 'traditions and culture passed down through generations',
                        example: 'We should preserve our cultural heritage.',
                        difficulty: 'hard',
                        icon: '🏛️'
                    },
                    {
                        english: 'household chores',
                        vietnamese: 'công việc nhà',
                        type: 'noun',
                        definition: 'regular tasks done to maintain a home',
                        example: 'Children should help with household chores.',
                        difficulty: 'easy',
                        icon: '🧹'
                    },
                    {
                        english: 'family values',
                        vietnamese: 'giá trị gia đình',
                        type: 'noun',
                        definition: 'important principles that guide family behavior',
                        example: 'Honesty and respect are our core family values.',
                        difficulty: 'medium',
                        icon: '💎'
                    },
                    {
                        english: 'generation gap',
                        vietnamese: 'khoảng cách thế hệ',
                        type: 'noun',
                        definition: 'differences in opinions between younger and older people',
                        example: 'The generation gap causes misunderstandings sometimes.',
                        difficulty: 'hard',
                        icon: '⏰'
                    },
                    {
                        english: 'nuclear family',
                        vietnamese: 'gia đình hạt nhân',
                        type: 'noun',
                        definition: 'a family consisting of parents and their children',
                        example: 'Many modern families are nuclear families.',
                        difficulty: 'hard',
                        icon: '👨‍👩‍👧‍👦'
                    },
                    {
                        english: 'privacy',
                        vietnamese: 'sự riêng tư',
                        type: 'noun',
                        definition: 'the state of being free from public attention',
                        example: 'Teenagers need their own privacy.',
                        difficulty: 'easy',
                        icon: '🔒'
                    },
                    {
                        english: 'affection',
                        vietnamese: 'tình cảm',
                        type: 'noun',
                        definition: 'gentle feeling of fondness or liking',
                        example: 'Parents show affection to their children in many ways.',
                        difficulty: 'medium',
                        icon: '❤️'
                    }
                ]
            },
            2: {
                title: 'Environment',
                words: [
                    {
                        english: 'climate change',
                        vietnamese: 'biến đổi khí hậu',
                        type: 'noun',
                        definition: 'long-term changes in global temperature and weather patterns',
                        example: 'Climate change is affecting our planet severely.',
                        difficulty: 'medium',
                        icon: '🌡️'
                    },
                    {
                        english: 'pollution',
                        vietnamese: 'ô nhiễm',
                        type: 'noun',
                        definition: 'harmful substances in the environment',
                        example: 'Air pollution in big cities is a serious problem.',
                        difficulty: 'easy',
                        icon: '🏭'
                    },
                    {
                        english: 'sustainable',
                        vietnamese: 'bền vững',
                        type: 'adjective',
                        definition: 'able to continue without harming the environment',
                        example: 'We need to develop sustainable energy sources.',
                        difficulty: 'medium',
                        icon: '♻️'
                    },
                    {
                        english: 'conservation',
                        vietnamese: 'sự bảo tồn',
                        type: 'noun',
                        definition: 'protection of natural resources',
                        example: 'Wildlife conservation is very important.',
                        difficulty: 'medium',
                        icon: '🦁'
                    },
                    {
                        english: 'recycle',
                        vietnamese: 'tái chế',
                        type: 'verb',
                        definition: 'to process used materials into new products',
                        example: 'We should recycle plastic bottles and paper.',
                        difficulty: 'easy',
                        icon: '♻️'
                    },
                    {
                        english: 'ecosystem',
                        vietnamese: 'hệ sinh thái',
                        type: 'noun',
                        definition: 'community of living things and their environment',
                        example: 'Coral reefs are delicate ecosystems.',
                        difficulty: 'hard',
                        icon: '🐠'
                    },
                    {
                        english: 'biodiversity',
                        vietnamese: 'đa dạng sinh học',
                        type: 'noun',
                        definition: 'variety of plant and animal life',
                        example: 'Tropical rainforests have rich biodiversity.',
                        difficulty: 'hard',
                        icon: '🌿'
                    },
                    {
                        english: 'deforestation',
                        vietnamese: 'phá rừng',
                        type: 'noun',
                        definition: 'cutting down trees in large areas',
                        example: 'Deforestation leads to soil erosion.',
                        difficulty: 'medium',
                        icon: '🌳'
                    },
                    {
                        english: 'renewable energy',
                        vietnamese: 'năng lượng tái tạo',
                        type: 'noun',
                        definition: 'energy from natural sources that can be replaced',
                        example: 'Solar and wind are types of renewable energy.',
                        difficulty: 'medium',
                        icon: '☀️'
                    },
                    {
                        english: 'carbon footprint',
                        vietnamese: 'dấu chân carbon',
                        type: 'noun',
                        definition: 'amount of carbon dioxide released by activities',
                        example: 'Using public transport reduces your carbon footprint.',
                        difficulty: 'hard',
                        icon: '👣'
                    },
                    {
                        english: 'global warming',
                        vietnamese: 'sự nóng lên toàn cầu',
                        type: 'noun',
                        definition: 'increase in Earths average temperature',
                        example: 'Global warming causes ice caps to melt.',
                        difficulty: 'medium',
                        icon: '🌍'
                    },
                    {
                        english: 'waste management',
                        vietnamese: 'quản lý chất thải',
                        type: 'noun',
                        definition: 'collection and disposal of garbage',
                        example: 'Proper waste management protects the environment.',
                        difficulty: 'medium',
                        icon: '🗑️'
                    },
                    {
                        english: 'organic',
                        vietnamese: 'hữu cơ',
                        type: 'adjective',
                        definition: 'produced without artificial chemicals',
                        example: 'Organic farming is better for the environment.',
                        difficulty: 'easy',
                        icon: '🥬'
                    },
                    {
                        english: 'extinction',
                        vietnamese: 'sự tuyệt chủng',
                        type: 'noun',
                        definition: 'when a species no longer exists',
                        example: 'Many animals face extinction due to habitat loss.',
                        difficulty: 'medium',
                        icon: '🦕'
                    },
                    {
                        english: 'habitat',
                        vietnamese: 'môi trường sống',
                        type: 'noun',
                        definition: 'natural home of plants or animals',
                        example: 'Wetlands are important habitats for birds.',
                        difficulty: 'easy',
                        icon: '🏞️'
                    },
                    {
                        english: 'emission',
                        vietnamese: 'sự thải ra',
                        type: 'noun',
                        definition: 'release of gases into the atmosphere',
                        example: 'Car emissions contribute to air pollution.',
                        difficulty: 'medium',
                        icon: '💨'
                    },
                    {
                        english: 'greenhouse effect',
                        vietnamese: 'hiệu ứng nhà kính',
                        type: 'noun',
                        definition: 'trapping of heat in Earths atmosphere',
                        example: 'The greenhouse effect is causing global temperatures to rise.',
                        difficulty: 'hard',
                        icon: '🏠'
                    },
                    {
                        english: 'solar panel',
                        vietnamese: 'tấm pin mặt trời',
                        type: 'noun',
                        definition: 'device that converts sunlight into electricity',
                        example: 'We installed solar panels on our roof.',
                        difficulty: 'easy',
                        icon: '☀️'
                    },
                    {
                        english: 'wind turbine',
                        vietnamese: 'tua-bin gió',
                        type: 'noun',
                        definition: 'machine that converts wind into electricity',
                        example: 'Wind turbines are common in coastal areas.',
                        difficulty: 'medium',
                        icon: '🌪️'
                    }
                ]
            }
            // Add more units as needed...
        };
    }

    loadCurrentUnit() {
        const unitData = this.units[this.currentUnit];
        if (!unitData) {
            this.currentUnit = 1;
            this.loadCurrentUnit();
            return;
        }
        
        this.currentWords = [...unitData.words];
        this.currentCardIndex = 0;
        this.updateUI();
        this.displayCurrentCard();
    }

    displayCurrentCard() {
        if (this.currentCardIndex >= this.currentWords.length) {
            this.completeUnit();
            return;
        }

        const word = this.currentWords[this.currentCardIndex];
        const isFlipped = this.isFlipped;
        
        // Update flashcard content
        document.getElementById('word-icon').textContent = word.icon;
        document.getElementById('word-text').textContent = word.english;
        document.getElementById('word-type').textContent = word.type;
        document.getElementById('vietnamese-translation').textContent = word.vietnamese;
        document.getElementById('english-definition').textContent = word.definition;
        document.getElementById('example-sentence').textContent = word.example;
        document.getElementById('translation-icon').textContent = word.icon;
        
        // Update difficulty styling
        const flashcard = document.getElementById('flashcard');
        flashcard.className = `flashcard ${isFlipped ? 'flipped' : ''}`;
        
        // Reset flip state
        this.isFlipped = false;
        
        // Update progress
        this.updateProgress();
    }

    updateUI() {
        const unitData = this.units[this.currentUnit];
        if (!unitData) return;
        
        document.getElementById('current-unit').textContent = this.currentUnit;
        document.getElementById('current-unit-title').textContent = unitData.title;
        document.getElementById('current-card').textContent = this.currentCardIndex + 1;
        document.getElementById('total-cards').textContent = this.currentWords.length;
        
        // Update unit list
        this.renderUnitList();
        
        // Update difficult words
        this.renderDifficultWords();
        
        // Update today's progress
        this.updateTodayProgress();
    }

    updateProgress() {
        const progress = ((this.currentCardIndex) / this.currentWords.length) * 100;
        document.getElementById('progress-bar').style.width = `${progress}%`;
        document.getElementById('progress-text').textContent = `${this.currentCardIndex} / ${this.currentWords.length} cards`;
        document.getElementById('overall-progress').textContent = Math.round(progress);
    }

    renderUnitList() {
        const unitList = document.getElementById('unit-list');
        unitList.innerHTML = Object.keys(this.units).map(unitId => {
            const unit = this.units[unitId];
            const isActive = parseInt(unitId) === this.currentUnit;
            return `
                <button onclick="selectUnit(${unitId})" 
                        class="w-full text-left p-3 rounded-lg border ${isActive ? 'bg-blue-50 border-blue-300' : 'border-gray-200 hover:border-gray-300'} transition-colors">
                    <div class="flex items-center">
                        <span class="text-xl mr-3">${unit.words[0]?.icon || '📚'}</span>
                        <div>
                            <div class="font-medium text-gray-800">Unit ${unitId}</div>
                            <div class="text-sm text-gray-600">${unit.title}</div>
                        </div>
                    </div>
                </button>
            `;
        }).join('');
    }

    renderDifficultWords() {
        const difficultWordsContainer = document.getElementById('difficult-words');
        if (this.difficultWords.length === 0) {
            difficultWordsContainer.innerHTML = '<p class="text-gray-500 text-sm">No difficult words marked yet</p>';
            return;
        }
        
        difficultWordsContainer.innerHTML = this.difficultWords.map(word => `
            <div class="p-2 bg-gray-50 rounded text-sm">
                <div class="font-medium text-gray-800">${word.english}</div>
                <div class="text-gray-600 text-xs">${word.vietnamese}</div>
            </div>
        `).join('');
    }

    updateTodayProgress() {
        const session = this.studySession;
        document.getElementById('cards-studied-today').textContent = session.cardsStudied;
        document.getElementById('time-spent-today').textContent = Math.floor((Date.now() - session.startTime) / 60000);
        document.getElementById('accuracy-today').textContent = session.cardsStudied > 0 ? 
            Math.round((session.correctAnswers / session.cardsStudied) * 100) + '%' : '100%';
    }

    setupEventListeners() {
        // Flashcard click to flip
        document.getElementById('flashcard').addEventListener('click', () => {
            this.flipCard();
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case ' ':
                    e.preventDefault();
                    this.flipCard();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    this.previousCard();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.nextCard();
                    break;
                case 'p':
                    e.preventDefault();
                    this.speakWord();
                    break;
                case 'd':
                    e.preventDefault();
                    this.markAsDifficult();
                    break;
                case 'l':
                    e.preventDefault();
                    this.markAsLearned();
                    break;
            }
        });
    }

    flipCard() {
        const flashcard = document.getElementById('flashcard');
        this.isFlipped = !this.isFlipped;
        flashcard.classList.toggle('flipped', this.isFlipped);
        
        if (this.isFlipped) {
            // Auto-pronounce when flipping to back
            setTimeout(() => this.speakTranslation(), 300);
        }
    }

    previousCard() {
        if (this.currentCardIndex > 0) {
            this.currentCardIndex--;
            this.displayCurrentCard();
        }
    }

    nextCard() {
        if (this.currentCardIndex < this.currentWords.length - 1) {
            this.currentCardIndex++;
            this.displayCurrentCard();
        } else {
            this.completeUnit();
        }
    }

    speakWord() {
        const word = this.currentWords[this.currentCardIndex];
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(word.english);
            utterance.lang = 'en-US';
            utterance.rate = 0.8;
            utterance.pitch = 1;
            speechSynthesis.speak(utterance);
        }
    }

    speakTranslation() {
        const word = this.currentWords[this.currentCardIndex];
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(word.vietnamese);
            utterance.lang = 'vi-VN';
            utterance.rate = 0.8;
            utterance.pitch = 1;
            speechSynthesis.speak(utterance);
        }
    }

    markAsDifficult() {
        const word = this.currentWords[this.currentCardIndex];
        const exists = this.difficultWords.some(w => w.english === word.english);
        
        if (!exists) {
            this.difficultWords.push(word);
            localStorage.setItem('difficultWords', JSON.stringify(this.difficultWords));
            this.renderDifficultWords();
            
            // Visual feedback
            const btn = document.getElementById('difficult-btn');
            btn.classList.add('bg-red-200');
            setTimeout(() => btn.classList.remove('bg-red-200'), 300);
        }
    }

    markAsLearned() {
        const word = this.currentWords[this.currentCardIndex];
        const exists = this.learnedWords.some(w => w.english === word.english);
        
        if (!exists) {
            this.learnedWords.push(word);
            localStorage.setItem('learnedWords', JSON.stringify(this.learnedWords));
            this.studySession.correctAnswers++;
            this.updateTodayProgress();
            
            // Visual feedback
            const btn = document.getElementById('learned-btn');
            btn.classList.add('bg-green-200');
            setTimeout(() => btn.classList.remove('bg-green-200'), 300);
        }
        
        // Auto-advance to next card
        setTimeout(() => this.nextCard(), 500);
    }

    shuffleCards() {
        // Fisher-Yates shuffle
        for (let i = this.currentWords.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.currentWords[i], this.currentWords[j]] = [this.currentWords[j], this.currentWords[i]];
        }
        this.currentCardIndex = 0;
        this.displayCurrentCard();
        
        // Visual feedback
        const btn = document.querySelector('[onclick="shuffleCards()"]');
        btn.classList.add('bg-purple-200');
        setTimeout(() => btn.classList.remove('bg-purple-200'), 300);
    }

    restartUnit() {
        this.currentCardIndex = 0;
        this.displayCurrentCard();
        
        // Visual feedback
        const btn = document.querySelector('[onclick="restartUnit()"]');
        btn.classList.add('bg-orange-200');
        setTimeout(() => btn.classList.remove('bg-orange-200'), 300);
    }

    toggleAutoPlay() {
        this.autoPlayEnabled = !this.autoPlayEnabled;
        const btn = document.getElementById('autoplay-btn');
        
        if (this.autoPlayEnabled) {
            btn.textContent = '⏸️ Pause';
            btn.classList.add('bg-blue-200');
            this.startAutoPlay();
        } else {
            btn.textContent = '▶️ Auto';
            btn.classList.remove('bg-blue-200');
            this.stopAutoPlay();
        }
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            if (!this.isFlipped) {
                this.flipCard();
            } else {
                setTimeout(() => this.nextCard(), 1000);
            }
        }, 3000);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    selectUnit(unitId) {
        this.currentUnit = unitId;
        localStorage.setItem('selectedUnit', unitId);
        this.loadCurrentUnit();
        this.closeUnitModal();
    }

    openUnitSelector() {
        const modal = document.getElementById('unit-modal');
        const grid = document.getElementById('unit-selector-grid');
        
        grid.innerHTML = Object.keys(this.units).map(unitId => {
            const unit = this.units[unitId];
            const isActive = parseInt(unitId) === this.currentUnit;
            return `
                <button onclick="vocabularyApp.selectUnit(${unitId})" 
                        class="p-4 rounded-lg border-2 ${isActive ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'} transition-colors text-left">
                    <div class="flex items-center mb-2">
                        <span class="text-2xl mr-3">${unit.words[0]?.icon || '📚'}</span>
                        <div>
                            <div class="font-semibold text-gray-800">Unit ${unitId}</div>
                            <div class="text-sm text-gray-600">${unit.title}</div>
                        </div>
                    </div>
                    <div class="text-xs text-gray-500">${unit.words.length} words</div>
                </button>
            `;
        }).join('');
        
        modal.classList.remove('hidden');
    }

    closeUnitModal() {
        document.getElementById('unit-modal').classList.add('hidden');
    }

    completeUnit() {
        // Save progress
        this.studySession.cardsStudied = this.currentWords.length;
        this.updateTodayProgress();
        
        // Show completion message
        alert(`🎉 Congratulations! You've completed Unit ${this.currentUnit}: ${this.units[this.currentUnit].title}`);
        
        // Offer to continue to next unit
        if (confirm('Would you like to continue to the next unit?')) {
            this.currentUnit = Math.min(this.currentUnit + 1, Math.max(...Object.keys(this.units).map(Number)));
            localStorage.setItem('selectedUnit', this.currentUnit);
            this.loadCurrentUnit();
        } else {
            this.restartUnit();
        }
    }

    startStudySession() {
        // Initialize session tracking
        this.studySession = {
            startTime: Date.now(),
            cardsStudied: 0,
            correctAnswers: 0
        };
        
        // Update UI every minute
        setInterval(() => {
            this.updateTodayProgress();
        }, 60000);
    }
}

// Global functions for UI interactions
function flipCard() {
    vocabularyApp.flipCard();
}

function previousCard() {
    vocabularyApp.previousCard();
}

function nextCard() {
    vocabularyApp.nextCard();
}

function speakWord() {
    vocabularyApp.speakWord();
}

function speakTranslation() {
    vocabularyApp.speakTranslation();
}

function markAsDifficult() {
    vocabularyApp.markAsDifficult();
}

function markAsLearned() {
    vocabularyApp.markAsLearned();
}

function shuffleCards() {
    vocabularyApp.shuffleCards();
}

function restartUnit() {
    vocabularyApp.restartUnit();
}

function toggleAutoPlay() {
    vocabularyApp.toggleAutoPlay();
}

function openUnitSelector() {
    vocabularyApp.openUnitSelector();
}

function closeUnitModal() {
    vocabularyApp.closeUnitModal();
}

function selectUnit(unitId) {
    vocabularyApp.selectUnit(unitId);
}

// Initialize the vocabulary app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.vocabularyApp = new VocabularyApp();
});

// Save progress before page unload
window.addEventListener('beforeunload', () => {
    if (window.vocabularyApp) {
        window.vocabularyApp.saveProgress();
    }
});