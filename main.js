// Global Success 10 - Main Application Logic
class EnglishLearningApp {
    constructor() {
        this.currentUser = this.loadUserData();
        this.units = this.initializeUnits();
        this.achievements = this.loadAchievements();
        this.init();
    }

    init() {
        this.initializeTypewriter();
        this.renderUnitGrid();
        this.updateDashboardStats();
        this.renderProgressChart();
        this.renderAchievements();
        this.animateElements();
        this.setupEventListeners();
    }

    initializeTypewriter() {
        if (document.getElementById('typed-text')) {
            new Typed('#typed-text', {
                strings: [
                    'Master English with AI',
                    'Global Success 10 Units',
                    'Interactive Learning',
                    'Vietnamese Students First'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
        }
    }

    initializeUnits() {
        return [
            {
                id: 1,
                title: 'Family Life',
                description: 'Modern family dynamics and relationships',
                icon: '👨‍👩‍👧‍👦',
                progress: 0,
                totalItems: 20,
                color: 'blue',
                topics: ['Family structures', 'Relationships', 'Daily routines', 'Communication']
            },
            {
                id: 2,
                title: 'Environment',
                description: 'Environmental protection and sustainability',
                icon: '🌱',
                progress: 0,
                totalItems: 20,
                color: 'green',
                topics: ['Climate change', 'Conservation', 'Pollution', 'Sustainable living']
            },
            {
                id: 3,
                title: 'Music',
                description: 'Musical genres, instruments, and cultural impact',
                icon: '🎵',
                progress: 0,
                totalItems: 20,
                color: 'purple',
                topics: ['Music genres', 'Instruments', 'Cultural music', 'Music history']
            },
            {
                id: 4,
                title: 'Community Service',
                description: 'Volunteering and social responsibility',
                icon: '🤝',
                progress: 0,
                totalItems: 20,
                color: 'orange',
                topics: ['Volunteering', 'Social issues', 'Community help', 'Charity work']
            },
            {
                id: 5,
                title: 'Inventions',
                description: 'Technological innovations and their impact',
                icon: '💡',
                progress: 0,
                totalItems: 20,
                color: 'yellow',
                topics: ['Technology', 'Innovations', 'Inventors', 'Future inventions']
            },
            {
                id: 6,
                title: 'Gender Equality',
                description: 'Diversity, inclusion, and equal rights',
                icon: '⚖️',
                progress: 0,
                totalItems: 20,
                color: 'pink',
                topics: ['Equal rights', 'Gender roles', 'Diversity', 'Inclusion']
            },
            {
                id: 7,
                title: 'International Organizations',
                description: 'Global cooperation and diplomacy',
                icon: '🌍',
                progress: 0,
                totalItems: 20,
                color: 'indigo',
                topics: ['UN', 'WHO', 'International cooperation', 'Global issues']
            },
            {
                id: 8,
                title: 'E-Learning',
                description: 'Digital education and online learning',
                icon: '💻',
                progress: 0,
                totalItems: 20,
                color: 'teal',
                topics: ['Online learning', 'Digital tools', 'Remote education', 'Technology in education']
            },
            {
                id: 9,
                title: 'Environmental Protection',
                description: 'Conservation and eco-friendly practices',
                icon: '🌿',
                progress: 0,
                totalItems: 20,
                color: 'emerald',
                topics: ['Conservation', 'Recycling', 'Eco-friendly practices', 'Environmental policies']
            },
            {
                id: 10,
                title: 'Ecotourism',
                description: 'Sustainable travel and cultural exchange',
                icon: '🏔️',
                progress: 0,
                totalItems: 20,
                color: 'cyan',
                topics: ['Sustainable tourism', 'Cultural exchange', 'Responsible travel', 'Nature tourism']
            }
        ];
    }

    renderUnitGrid() {
        const grid = document.getElementById('unit-grid');
        if (!grid) return;

        grid.innerHTML = this.units.map(unit => `
            <div class="unit-card card-hover rounded-xl p-6 border border-gray-200 cursor-pointer group" 
                 onclick="selectUnit(${unit.id})" data-unit-id="${unit.id}">
                <div class="text-center">
                    <div class="text-4xl mb-4 group-hover:scale-110 transition-transform">${unit.icon}</div>
                    <h3 class="text-lg font-semibold text-gray-800 mb-2">${unit.title}</h3>
                    <p class="text-sm text-gray-600 mb-4">${unit.description}</p>
                    
                    <!-- Progress Circle -->
                    <div class="relative w-16 h-16 mx-auto mb-4">
                        <svg class="w-16 h-16 progress-ring">
                            <circle cx="32" cy="32" r="28" stroke="#e5e7eb" stroke-width="4" fill="none"/>
                            <circle cx="32" cy="32" r="28" stroke="#3b82f6" stroke-width="4" fill="none"
                                    stroke-dasharray="176" stroke-dashoffset="${176 - (unit.progress / 100) * 176}"
                                    class="transition-all duration-500"/>
                        </svg>
                        <div class="absolute inset-0 flex items-center justify-center text-sm font-semibold text-gray-700">
                            ${unit.progress}%
                        </div>
                    </div>
                    
                    <div class="text-xs text-gray-500">
                        ${unit.totalItems} items • ${unit.topics.length} topics
                    </div>
                </div>
            </div>
        `).join('');
    }

    updateDashboardStats() {
        const stats = this.calculateStats();
        
        this.animateCounter('vocabulary-learned', stats.vocabularyLearned);
        this.animateCounter('lessons-completed', stats.lessonsCompleted);
        this.animateCounter('study-streak', stats.studyStreak);
        this.animateCounter('accuracy-rate', stats.accuracyRate, '%');
    }

    calculateStats() {
        const userData = this.currentUser;
        return {
            vocabularyLearned: userData.vocabularyLearned || 156,
            lessonsCompleted: userData.lessonsCompleted || 23,
            studyStreak: userData.studyStreak || 7,
            accuracyRate: userData.accuracyRate || 87
        };
    }

    animateCounter(elementId, targetValue, suffix = '') {
        const element = document.getElementById(elementId);
        if (!element) return;

        anime({
            targets: { value: 0 },
            value: targetValue,
            duration: 2000,
            easing: 'easeOutExpo',
            update: function(anim) {
                element.textContent = Math.round(anim.animatables[0].target.value) + suffix;
            }
        });
    }

    renderProgressChart() {
        const chartElement = document.getElementById('progress-chart');
        if (!chartElement) return;

        const chart = echarts.init(chartElement);
        const option = {
            title: {
                text: 'Learning Progress Over Time',
                left: 'center',
                textStyle: { color: '#374151', fontSize: 16, fontWeight: 'bold' }
            },
            tooltip: {
                trigger: 'axis',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderColor: '#e5e7eb',
                textStyle: { color: '#374151' }
            },
            xAxis: {
                type: 'category',
                data: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
                axisLine: { lineStyle: { color: '#e5e7eb' } },
                axisLabel: { color: '#6b7280' }
            },
            yAxis: {
                type: 'value',
                axisLine: { lineStyle: { color: '#e5e7eb' } },
                axisLabel: { color: '#6b7280' },
                splitLine: { lineStyle: { color: '#f3f4f6' } }
            },
            series: [
                {
                    name: 'Vocabulary',
                    type: 'line',
                    data: [20, 45, 78, 120, 156, 189],
                    smooth: true,
                    lineStyle: { color: '#3b82f6', width: 3 },
                    itemStyle: { color: '#3b82f6' },
                    areaStyle: { color: 'rgba(59, 130, 246, 0.1)' }
                },
                {
                    name: 'Grammar',
                    type: 'line',
                    data: [15, 32, 58, 89, 125, 148],
                    smooth: true,
                    lineStyle: { color: '#f97316', width: 3 },
                    itemStyle: { color: '#f97316' },
                    areaStyle: { color: 'rgba(249, 115, 22, 0.1)' }
                },
                {
                    name: 'Reading',
                    type: 'line',
                    data: [8, 18, 35, 52, 74, 92],
                    smooth: true,
                    lineStyle: { color: '#10b981', width: 3 },
                    itemStyle: { color: '#10b981' },
                    areaStyle: { color: 'rgba(16, 185, 129, 0.1)' }
                }
            ],
            legend: {
                bottom: 10,
                textStyle: { color: '#374151' }
            }
        };

        chart.setOption(option);
        
        // Make chart responsive
        window.addEventListener('resize', () => chart.resize());
    }

    renderAchievements() {
        const achievementsList = document.getElementById('achievements-list');
        if (!achievementsList) return;

        const achievements = [
            { icon: '🏆', title: 'Vocabulary Master', description: 'Learned 100 new words', date: '2 days ago', completed: true },
            { icon: '📚', title: 'Grammar Guru', description: 'Completed 5 grammar lessons', date: '1 week ago', completed: true },
            { icon: '🔥', title: 'Study Streak', description: '7 days in a row', date: 'Today', completed: true },
            { icon: '🎯', title: 'Quiz Champion', description: '90% accuracy in quizzes', date: '3 days ago', completed: false }
        ];

        achievementsList.innerHTML = achievements.map(achievement => `
            <div class="flex items-center p-4 bg-gray-50 rounded-lg ${achievement.completed ? 'border-l-4 border-green-500' : 'border-l-4 border-gray-300'}">
                <div class="text-2xl mr-4">${achievement.icon}</div>
                <div class="flex-1">
                    <h4 class="font-semibold text-gray-800">${achievement.title}</h4>
                    <p class="text-sm text-gray-600">${achievement.description}</p>
                    <span class="text-xs text-gray-500">${achievement.date}</span>
                </div>
                ${achievement.completed ? '<div class="text-green-500">✓</div>' : '<div class="text-gray-400">○</div>'}
            </div>
        `).join('');
    }

    animateElements() {
        // Animate unit cards on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    anime({
                        targets: entry.target,
                        translateY: [50, 0],
                        opacity: [0, 1],
                        duration: 800,
                        easing: 'easeOutExpo',
                        delay: anime.stagger(100)
                    });
                }
            });
        });

        document.querySelectorAll('.unit-card').forEach(card => {
            observer.observe(card);
        });

        // Animate stats counters
        setTimeout(() => {
            this.updateDashboardStats();
        }, 1000);
    }

    setupEventListeners() {
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case '1':
                        e.preventDefault();
                        window.location.href = 'vocabulary.html';
                        break;
                    case '2':
                        e.preventDefault();
                        window.location.href = 'grammar.html';
                        break;
                    case '3':
                        e.preventDefault();
                        window.location.href = 'reading.html';
                        break;
                    case '4':
                        e.preventDefault();
                        window.location.href = 'listening.html';
                        break;
                    case '5':
                        e.preventDefault();
                        window.location.href = 'quiz.html';
                        break;
                    case '6':
                        e.preventDefault();
                        window.location.href = 'chatbot.html';
                        break;
                }
            }
        });

        // Mobile menu toggle (if needed)
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        if (mobileMenuButton) {
            mobileMenuButton.addEventListener('click', this.toggleMobileMenu);
        }
    }

    loadUserData() {
        const stored = localStorage.getItem('englishLearningUser');
        return stored ? JSON.parse(stored) : {
            vocabularyLearned: 156,
            lessonsCompleted: 23,
            studyStreak: 7,
            accuracyRate: 87,
            completedUnits: [],
            currentUnit: 1,
            studyTime: 12450, // in minutes
            lastStudyDate: new Date().toISOString()
        };
    }

    saveUserData() {
        localStorage.setItem('englishLearningUser', JSON.stringify(this.currentUser));
    }

    loadAchievements() {
        const stored = localStorage.getItem('englishLearningAchievements');
        return stored ? JSON.parse(stored) : [];
    }

    saveAchievements() {
        localStorage.setItem('englishLearningAchievements', JSON.stringify(this.achievements));
    }

    toggleMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        if (menu) {
            menu.classList.toggle('hidden');
        }
    }

    // Utility methods
    formatTime(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours}h ${mins}m`;
    }

    calculateStudyStreak() {
        const lastStudy = new Date(this.currentUser.lastStudyDate);
        const today = new Date();
        const diffTime = Math.abs(today - lastStudy);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays <= 1 ? this.currentUser.studyStreak : 0;
    }
}

// Global functions for UI interactions
function selectUnit(unitId) {
    const app = window.englishApp;
    app.currentUser.currentUnit = unitId;
    app.saveUserData();
    
    // Show unit selection modal or navigate to specific unit
    showUnitModal(unitId);
}

function showUnitModal(unitId) {
    const unit = window.englishApp.units.find(u => u.id === unitId);
    if (!unit) return;

    // Create modal (simplified version)
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-xl p-8 max-w-md w-full mx-4">
            <div class="text-center">
                <div class="text-6xl mb-4">${unit.icon}</div>
                <h2 class="text-2xl font-bold text-gray-800 mb-2">${unit.title}</h2>
                <p class="text-gray-600 mb-6">${unit.description}</p>
                <div class="space-y-3 mb-6">
                    ${unit.topics.map(topic => `<div class="text-sm bg-gray-100 px-3 py-1 rounded-full inline-block mr-2 mb-2">${topic}</div>`).join('')}
                </div>
                <div class="flex gap-3">
                    <button onclick="startVocabulary(${unitId})" class="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">Vocabulary</button>
                    <button onclick="startGrammar(${unitId})" class="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors">Grammar</button>
                    <button onclick="startReading(${unitId})" class="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">Reading</button>
                </div>
                <button onclick="closeModal()" class="mt-4 text-gray-500 hover:text-gray-700">Close</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    window.currentModal = modal;
}

function closeModal() {
    if (window.currentModal) {
        window.currentModal.remove();
        window.currentModal = null;
    }
}

function startVocabulary(unitId) {
    localStorage.setItem('selectedUnit', unitId);
    window.location.href = 'vocabulary.html';
}

function startGrammar(unitId) {
    localStorage.setItem('selectedUnit', unitId);
    window.location.href = 'grammar.html';
}

function startReading(unitId) {
    localStorage.setItem('selectedUnit', unitId);
    window.location.href = 'reading.html';
}

function startLearning() {
    const firstIncompleteUnit = window.englishApp.units.find(unit => unit.progress < 100);
    if (firstIncompleteUnit) {
        selectUnit(firstIncompleteUnit.id);
    } else {
        selectUnit(1); // Start with unit 1 if all complete
    }
}

function openChatbot() {
    window.location.href = 'chatbot.html';
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.englishApp = new EnglishLearningApp();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EnglishLearningApp;
}