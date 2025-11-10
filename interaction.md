# English Learning App - Interaction Design

## Core Learning Interactions

### 1. Vocabulary Flashcard System
- **Flashcard Interface**: Click to flip cards showing English word (front) and Vietnamese translation with pronunciation (back)
- **Audio Pronunciation**: Click speaker icon to hear word pronunciation via Web Speech API
- **Progress Tracking**: Visual progress bar showing completed cards in current unit
- **Navigation**: Previous/Next buttons with keyboard shortcuts (arrow keys)
- **Completion State**: Mark cards as "learned" with visual indicators

### 2. Grammar Learning Module
- **Interactive Lessons**: Expandable sections with grammar explanations
- **Exercise Types**: 
  - Multiple choice questions with instant feedback
  - Fill-in-the-blank exercises with real-time validation
  - Sentence rearrangement drag-and-drop activities
  - Error correction exercises
- **Progress Indicators**: Show completion status for each grammar point
- **Hint System**: Contextual hints available on demand

### 3. Reading Comprehension
- **Passage Display**: Clean typography with adjustable font size
- **Question Interface**: Side panel with multiple-choice questions
- **Cloze Test**: Interactive text with dropdown word selection
- **TOEFL-style Questions**: Traditional multiple choice with detailed explanations
- **Timer Function**: Optional timed reading with performance metrics
- **Highlight Tool**: Select and highlight important text passages

### 4. Listening Exercises
- **Audio Player**: Custom controls with playback speed adjustment
- **Question Types**:
  - True/False statements with immediate feedback
  - Multiple choice questions (3 options) with audio replay
  - Note-taking area for comprehension practice
- **Transcript Toggle**: Show/hide transcript after completion
- **Replay Controls**: Section replay and full audio restart

### 5. Quiz System
- **Customizable Quizzes**: Filter by unit, question type, and difficulty
- **Question Pool**: Random selection from 100+ questions per unit
- **Progress Tracking**: Real-time score display and performance analytics
- **Review Mode**: Detailed explanations after quiz completion
- **Adaptive Learning**: Difficulty adjustment based on performance

### 6. AI Chatbot Assistant
- **Natural Language Interface**: Text-based conversation with AI tutor
- **Context Awareness**: Understands current unit and learning progress
- **Query Types**:
  - Vocabulary definitions and usage examples
  - Grammar explanations and clarification
  - Learning strategy recommendations
  - Cultural context explanations
- **Response Display**: Formatted responses with examples and audio

### 7. Progress Dashboard
- **Visual Analytics**: Charts showing learning progress over time
- **Achievement System**: Badges and milestones for motivation
- **Study Streaks**: Daily learning goal tracking
- **Weak Areas Identification**: AI-powered recommendations for improvement
- **Performance Metrics**: Detailed statistics on each learning module

### 8. Unit Navigation
- **Unit Selector**: Visual grid of all 10 units with progress indicators
- **Quick Access**: Recently studied units and bookmarked content
- **Search Function**: Find specific topics or vocabulary across all units
- **Bookmark System**: Save difficult content for later review

## User Experience Flow

1. **Dashboard Entry**: Users see overview of progress and quick access to continue learning
2. **Unit Selection**: Choose from 10 thematic units with visual progress indicators
3. **Learning Path**: Flexible navigation between vocabulary, grammar, reading, and listening
4. **Interactive Practice**: Engage with various exercise types with immediate feedback
5. **Progress Tracking**: View detailed analytics and receive personalized recommendations
6. **AI Assistance**: Access chatbot for additional support and explanations

## Technical Implementation Notes

- All interactions use modern JavaScript with smooth animations
- Responsive design ensures functionality across devices
- Offline capability for core learning content
- Real-time progress synchronization
- Accessibility features including keyboard navigation and screen reader support