// AI Learning Assistant Chatbot
class ChatbotApp {
    constructor() {
        this.currentUnit = parseInt(localStorage.getItem('selectedUnit')) || 1;
        this.conversationHistory = [];
        this.isTyping = false;
        this.isRecording = false;
        this.recognition = null;
        this.quickPrompts = [];
        this.currentFocus = 'vocabulary';
        
        this.init();
    }

    init() {
        this.initializeQuickPrompts();
        this.setupEventListeners();
        this.setupVoiceRecognition();
        this.loadConversationHistory();
        this.displayQuickPrompts();
    }

    initializeQuickPrompts() {
        this.quickPrompts = {
            vocabulary: [
                "What does 'sustainable' mean?",
                "Can you give me examples of family vocabulary?",
                "How do I pronounce 'generation'?",
                "What's the difference between 'household' and 'family'?"
            ],
            grammar: [
                "Explain present simple tense",
                "When do I use 'have' vs 'has'?",
                "What are conditional sentences?",
                "How do I form questions in English?"
            ],
            reading: [
                "How can I improve my reading speed?",
                "What are some reading comprehension strategies?",
                "How do I identify the main idea?",
                "What should I do when I don't understand a word?"
            ],
            listening: [
                "How can I improve my listening skills?",
                "What should I focus on when listening?",
                "How do I practice listening effectively?",
                "What if I don't understand every word?"
            ],
            general: [
                "How can I stay motivated to learn English?",
                "What's the best way to memorize vocabulary?",
                "How long should I study each day?",
                "Can you recommend learning strategies?"
            ]
        };
    }

    setupEventListeners() {
        // Focus change listeners
        document.querySelectorAll('input[name="focus"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.currentFocus = e.target.value;
                this.displayQuickPrompts();
            });
        });

        // Input listeners
        const messageInput = document.getElementById('message-input');
        messageInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        messageInput.addEventListener('input', (e) => {
            this.adjustTextareaHeight(e.target);
        });
    }

    setupVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';

            this.recognition.onstart = () => {
                this.isRecording = true;
                const voiceBtn = document.getElementById('voice-btn');
                voiceBtn.classList.add('recording');
                voiceBtn.textContent = '⏹️';
                this.showNotification('🎤 Recording... Speak now!', 'info');
            };

            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('message-input').value = transcript;
                this.adjustTextareaHeight(document.getElementById('message-input'));
            };

            this.recognition.onend = () => {
                this.isRecording = false;
                const voiceBtn = document.getElementById('voice-btn');
                voiceBtn.classList.remove('recording');
                voiceBtn.textContent = '🎤';
                this.showNotification('✅ Recording complete', 'success');
            };

            this.recognition.onerror = (event) => {
                this.isRecording = false;
                const voiceBtn = document.getElementById('voice-btn');
                voiceBtn.classList.remove('recording');
                voiceBtn.textContent = '🎤';
                this.showNotification('❌ Voice recognition error. Please try again.', 'error');
            };
        }
    }

    displayQuickPrompts() {
        const container = document.getElementById('quick-prompts');
        const prompts = this.quickPrompts[this.currentFocus] || this.quickPrompts.general;
        
        container.innerHTML = prompts.map(prompt => `
            <div class="quick-prompt p-3 rounded-lg text-sm" onclick="sendQuickPrompt('${prompt}')">
                ${prompt}
            </div>
        `).join('');
    }

    sendQuickPrompt(prompt) {
        document.getElementById('message-input').value = prompt;
        this.sendMessage();
    }

    sendMessage() {
        const input = document.getElementById('message-input');
        const message = input.value.trim();
        
        if (!message || this.isTyping) return;

        // Clear input
        input.value = '';
        this.adjustTextareaHeight(input);

        // Add user message to chat
        this.addMessage(message, 'user');

        // Show typing indicator
        this.showTypingIndicator();

        // Generate AI response
        setTimeout(() => {
            const response = this.generateResponse(message);
            this.hideTypingIndicator();
            this.addMessage(response, 'ai');
        }, 1000 + Math.random() * 1000); // Simulate typing delay
    }

    addMessage(message, sender) {
        const chatMessages = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        
        if (sender === 'user') {
            messageDiv.className = 'flex items-end justify-end space-x-3 mb-6';
            messageDiv.innerHTML = `
                <div class="message-bubble user-message p-4 rounded-xl">
                    ${this.formatMessage(message)}
                </div>
                <div class="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                    YOU
                </div>
            `;
        } else {
            messageDiv.className = 'flex items-start space-x-3 mb-6';
            messageDiv.innerHTML = `
                <div class="ai-avatar">AI</div>
                <div class="message-bubble ai-message p-4 rounded-xl">
                    ${this.formatMessage(message)}
                </div>
            `;
        }

        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Save to conversation history
        this.conversationHistory.push({
            sender: sender,
            message: message,
            timestamp: new Date().toISOString()
        });

        // Limit conversation history
        if (this.conversationHistory.length > 100) {
            this.conversationHistory = this.conversationHistory.slice(-50);
        }

        this.saveConversationHistory();
    }

    formatMessage(message) {
        // Format message with proper line breaks and styling
        return message
            .replace(/\n/g, '<br>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>');
    }

    generateResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Check for specific topics
        if (lowerMessage.includes('vocabulary') || lowerMessage.includes('mean') || lowerMessage.includes('definition')) {
            return this.generateVocabularyResponse(userMessage);
        } else if (lowerMessage.includes('grammar') || lowerMessage.includes('tense') || lowerMessage.includes('sentence')) {
            return this.generateGrammarResponse(userMessage);
        } else if (lowerMessage.includes('reading') || lowerMessage.includes('comprehension')) {
            return this.generateReadingResponse(userMessage);
        } else if (lowerMessage.includes('listening') || lowerMessage.includes('hear') || lowerMessage.includes('audio')) {
            return this.generateListeningResponse(userMessage);
        } else if (lowerMessage.includes('study') || lowerMessage.includes('learn') || lowerMessage.includes('practice')) {
            return this.generateStudyTipsResponse(userMessage);
        } else {
            return this.generateGeneralResponse(userMessage);
        }
    }

    generateVocabularyResponse(message) {
        if (message.toLowerCase().includes('sustainable')) {
            return `**Sustainable** (adjective) /səˈsteɪnəbl/

**Meaning:** Able to continue over a period of time without causing damage to the environment or depleting resources.

**Examples:**
• We need to develop **sustainable** energy sources like solar and wind power.
• The company has adopted **sustainable** business practices to reduce waste.

**Synonyms:** renewable, maintainable, eco-friendly
**Antonyms:** unsustainable, temporary, damaging

**Vietnamese:** bền vững, có thể duy trì được

Would you like me to provide more examples or explain related vocabulary?`;
        } else if (message.toLowerCase().includes('family') || message.toLowerCase().includes('household')) {
            return `**Family vs Household - What's the difference?**

**Family** refers to people related by blood, marriage, or adoption:
• My **family** includes my parents, siblings, and grandparents.
• She comes from a large **family** with five children.

**Household** refers to people living together in the same house:
• Our **household** consists of three people: my roommate and me.
• The average **household** income in this area is quite high.

**Key difference:**
- Family = relationship connection
- Household = living arrangement

A household can include family members, but also roommates or domestic partners who aren't related.`;
        } else {
            return `I'd be happy to help you with vocabulary! You can ask me about:

• **Word meanings and definitions**
• **Pronunciation guidance**
• **Usage examples in sentences**
• **Synonyms and antonyms**
• **Vietnamese translations**

Just type a word or phrase you'd like to learn about, and I'll provide a detailed explanation with examples.

For example, try asking: "What does 'generation gap' mean?" or "How do you pronounce 'sustainable'?"`;
        }
    }

    generateGrammarResponse(message) {
        if (message.toLowerCase().includes('present simple') || message.toLowerCase().includes('simple present')) {
            return `**Present Simple Tense**

**When to use:**
• Regular habits and routines: "I **go** to school every day."
• Permanent situations: "She **works** in a hospital."
• General truths: "Water **boils** at 100°C."
• Fixed schedules: "The train **leaves** at 9 AM."

**Structure:**
• **Positive:** Subject + verb (add -s for he/she/it)
  - I work, you work, he/she/it **works**
• **Negative:** Subject + do/does + not + verb
  - I **don't** work, he/she/it **doesn't** work
• **Questions:** Do/Does + subject + verb?
  - **Do** you work? **Does** he work?

**Time expressions:** always, usually, often, sometimes, never, every day/week/month

Would you like practice exercises or help with a specific example?`;
        } else if (message.toLowerCase().includes('conditional') || message.toLowerCase().includes('if')) {
            return `**Conditional Sentences**

**Zero Conditional (always true):**
If + present simple, present simple
• "If you **heat** water to 100°C, it **boils**."

**First Conditional (real possibility):**
If + present simple, will + base verb
• "If it **rains** tomorrow, we **will stay** home."

**Second Conditional (unreal/hypothetical):**
If + past simple, would + base verb
• "If I **were** rich, I **would travel** the world."

**Third Conditional (past hypothetical):**
If + past perfect, would have + past participle
• "If I **had studied** harder, I **would have passed** the exam."

**Key points:**
• Zero: scientific facts, general truths
• First: real future possibilities
• Second: imaginary present/future situations
• Third: regrets about the past

Need help with specific examples?`;
        } else {
            return `I can help you with various grammar topics! Try asking about:

• **Verb tenses** (present simple, past continuous, present perfect, etc.)
• **Conditional sentences** (if-clauses)
• **Question formation**
• **Passive voice**
• **Reported speech**
• **Articles** (a, an, the)
• **Prepositions**

For example, you could ask:
- "Explain present perfect tense"
- "How do I form questions in English?"
- "What's the difference between 'will' and 'going to'?"

What specific grammar topic would you like to explore?`;
        }
    }

    generateReadingResponse(message) {
        return `**Reading Comprehension Strategies**

**Before Reading:**
• **Preview the text** - Look at headings, subheadings, and pictures
• **Activate background knowledge** - Think about what you already know
• **Set a purpose** - Decide why you're reading

**During Reading:**
• **Skim first** - Get the main idea quickly
• **Scan for specific information** - Look for keywords
• **Read actively** - Ask questions, make predictions
• **Use context clues** - Guess meaning from surrounding words
• **Highlight key points** - Mark important information

**After Reading:**
• **Summarize** - Write or say the main points in your own words
• **Check comprehension** - Answer questions about the text
• **Reflect** - Think about what you learned
• **Review vocabulary** - Note new words and expressions

**When you don't understand:**
• Don't stop for every unknown word
• Use pictures and context
• Break long sentences into shorter parts
• Read the sentence before and after for clues

**Practice tips:**
• Read a variety of materials (news, stories, articles)
• Start with easier texts and gradually increase difficulty
• Read regularly, even just 15-20 minutes daily
• Join reading groups or discussions

Would you like specific strategies for TOEFL-style passages or help with a particular reading challenge?`;
    }

    generateListeningResponse(message) {
        return `**Listening Comprehension Strategies**

**Before Listening:**
• **Predict content** - Think about what you might hear
• **Review vocabulary** - Look at key words related to the topic
• **Set a purpose** - Know why you're listening

**While Listening:**
• **Focus on main ideas** - Don't worry about every word
• **Listen for keywords** - Pay attention to important vocabulary
• **Note tone and emotion** - Understand the speaker's attitude
• **Use visual cues** - If available, watch body language and context
• **Don't translate** - Try to understand directly in English

**Different listening situations:**

**Conversations:**
• Listen for who, what, where, when, why
• Notice turn-taking and responses
• Pay attention to informal expressions

**Lectures/Presentations:**
• Listen for structure words (first, second, however, therefore)
• Note examples and supporting details
• Follow the speaker's organization

**News/Announcements:**
• Focus on facts and key information
• Listen for dates, numbers, and names
• Understand the main point quickly

**Practice activities:**
• Listen to podcasts on topics you enjoy
• Watch movies/TV shows with English subtitles
• Practice with audio books
• Listen to English songs and follow lyrics
• Use language learning apps with audio

**If you don't understand:**
• Keep listening - the next part might be clearer
• Guess from context and tone
• Don't panic or stop listening
• Focus on what you DO understand

Would you like help with specific listening exercises or practice materials?`;
    }

    generateStudyTipsResponse(message) {
        return `**Effective English Learning Strategies**

**Daily Study Routine:**
• **Consistency over intensity** - 30 minutes daily is better than 3 hours once a week
• **Mix different skills** - Combine reading, listening, speaking, and writing
• **Set specific goals** - "Learn 10 new words" instead of "study English"
• **Track progress** - Keep a learning journal or log

**Vocabulary Learning:**
• **Learn in context** - Study words in sentences, not isolation
• **Use spaced repetition** - Review words at increasing intervals
• **Create word associations** - Connect new words to familiar concepts
• **Practice actively** - Use new words in your own sentences

**Grammar Improvement:**
• **Learn rules, then practice** - Understand the pattern, then apply it
• **Notice grammar in real content** - Pay attention when reading/listening
• **Start with communication** - Focus on being understood, then refine
• **Learn from mistakes** - Keep an error log and review regularly

**Motivation Tips:**
• **Connect to your interests** - Read about topics you enjoy
• **Set realistic goals** - Achievable targets build confidence
• **Celebrate progress** - Acknowledge improvements, no matter how small
• **Find study partners** - Learning together can be more engaging
• **Use English for real purposes** - Social media, emails, hobbies

**Time Management:**
• **Study when you're alert** - Find your best learning time
• **Use small time blocks** - 15-20 minute sessions throughout the day
• **Combine with daily activities** - Listen to podcasts while commuting
• **Take breaks** - Rest helps consolidate learning

**Overcoming Challenges:**
• **Plateaus are normal** - Progress isn't always linear
• **Don't fear mistakes** - Errors are part of learning
• **Stay patient** - Language learning takes time
• **Seek help when needed** - Teachers, tutors, or language exchange partners

Remember: Everyone learns differently. Experiment to find what works best for you!

What specific challenge are you facing in your English learning journey?`;
    }

    generateGeneralResponse(message) {
        const responses = [
            `That's a great question! Let me help you understand this better. Could you tell me more specifically what aspect you'd like to explore? For example, are you asking about:

• Vocabulary and word meanings?
• Grammar rules and usage?
• Reading strategies?
• Listening techniques?
• General study tips?

I'm here to help with any English learning questions you have!`,

            `I appreciate your question! To give you the most helpful answer, could you clarify what specific area you're interested in? I can assist with:

📚 **Vocabulary** - definitions, pronunciation, usage
✏️ **Grammar** - rules, examples, practice
📖 **Reading** - comprehension strategies
🎧 **Listening** - improvement techniques
🎯 **Study methods** - learning strategies

What would you like to focus on?`,

            `I'm here to help you with your English learning journey! I can assist with various topics such as vocabulary, grammar, reading strategies, listening skills, and study techniques.

If you have a specific question about any of these areas, feel free to ask. For example:
- "What does [word] mean?"
- "How do I use [grammar point]?"
- "How can I improve my reading?"
- "What are some listening strategies?"

What would you like to learn about today?`
        ];

        return responses[Math.floor(Math.random() * responses.length)];
    }

    showTypingIndicator() {
        document.getElementById('typing-indicator').classList.remove('hidden');
        this.isTyping = true;
        
        // Scroll to show typing indicator
        const chatMessages = document.getElementById('chat-messages');
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    hideTypingIndicator() {
        document.getElementById('typing-indicator').classList.add('hidden');
        this.isTyping = false;
    }

    startVoiceInput() {
        if (!this.recognition) {
            this.showNotification('❌ Voice input not supported in this browser', 'error');
            return;
        }

        if (this.isRecording) {
            this.recognition.stop();
        } else {
            this.recognition.start();
        }
    }

    clearChat() {
        if (confirm('Are you sure you want to clear the chat history?')) {
            document.getElementById('chat-messages').innerHTML = `
                <div class="flex items-start space-x-3 mb-6">
                    <div class="ai-avatar">AI</div>
                    <div class="message-bubble ai-message p-4 rounded-xl">
                        <p class="mb-2">Hello! I'm your AI Learning Assistant. I'm here to help you with:</p>
                        <ul class="list-disc list-inside space-y-1 text-sm">
                            <li>📚 Vocabulary definitions and usage</li>
                            <li>✏️ Grammar explanations and examples</li>
                            <li>📖 Reading comprehension strategies</li>
                            <li>🎧 Listening practice tips</li>
                            <li>🎯 Learning strategies and motivation</li>
                        </ul>
                        <p class="mt-3 text-sm">What would you like to learn about today?</p>
                    </div>
                </div>
            `;
            this.conversationHistory = [];
            this.saveConversationHistory();
            this.showNotification('🗑️ Chat history cleared', 'info');
        }
    }

    exportChat() {
        if (this.conversationHistory.length === 0) {
            this.showNotification('📤 No conversation to export', 'info');
            return;
        }

        let exportText = 'Global Success 10 - AI Learning Assistant Chat\n';
        exportText += '=====================================\n\n';
        
        this.conversationHistory.forEach(message => {
            const time = new Date(message.timestamp).toLocaleString();
            exportText += `[${time}] ${message.sender.toUpperCase()}:\n`;
            exportText += `${message.message}\n\n`;
        });

        const blob = new Blob([exportText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `english-learning-chat-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification('📤 Chat exported successfully', 'success');
    }

    toggleVoice() {
        const button = document.getElementById('voice-toggle');
        if (this.recognition) {
            this.showNotification('🎤 Voice input ready! Click the microphone button to start recording.', 'info');
        } else {
            this.showNotification('❌ Voice input not supported in this browser', 'error');
        }
    }

    adjustTextareaHeight(textarea) {
        textarea.style.height = 'auto';
        const newHeight = Math.min(textarea.scrollHeight, 120);
        textarea.style.height = newHeight + 'px';
    }

    handleInputKeydown(event) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            this.sendMessage();
        }
    }

    saveConversationHistory() {
        localStorage.setItem('chatbotHistory', JSON.stringify(this.conversationHistory));
    }

    loadConversationHistory() {
        const saved = localStorage.getItem('chatbotHistory');
        if (saved) {
            try {
                this.conversationHistory = JSON.parse(saved);
                // Optionally restore last few messages
                const recentMessages = this.conversationHistory.slice(-10);
                // Implementation would restore these to the chat interface
            } catch (e) {
                console.error('Error loading chat history:', e);
            }
        }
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

    // Feature shortcut methods
    askVocabulary() {
        this.sendQuickPrompt("Can you help me understand vocabulary better?");
    }

    askGrammar() {
        this.sendQuickPrompt("What grammar topics should I focus on?");
    }

    askReading() {
        this.sendQuickPrompt("How can I improve my reading comprehension?");
    }

    askListening() {
        this.sendQuickPrompt("What are the best listening practice strategies?");
    }
}

// Global functions for UI interactions
function sendMessage() {
    chatbotApp.sendMessage();
}

function sendQuickPrompt(prompt) {
    chatbotApp.sendQuickPrompt(prompt);
}

function startVoiceInput() {
    chatbotApp.startVoiceInput();
}

function clearChat() {
    chatbotApp.clearChat();
}

function exportChat() {
    chatbotApp.exportChat();
}

function toggleVoice() {
    chatbotApp.toggleVoice();
}

function handleInputKeydown(event) {
    chatbotApp.handleInputKeydown(event);
}

function adjustTextareaHeight(textarea) {
    chatbotApp.adjustTextareaHeight(textarea);
}

function askVocabulary() {
    chatbotApp.askVocabulary();
}

function askGrammar() {
    chatbotApp.askGrammar();
}

function askReading() {
    chatbotApp.askReading();
}

function askListening() {
    chatbotApp.askListening();
}

// Initialize the chatbot app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.chatbotApp = new ChatbotApp();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ChatbotApp;
}