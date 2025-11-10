# English Learning App - Project Outline

## File Structure

### Core HTML Pages
- **index.html** - Main dashboard with unit overview and progress tracking
- **vocabulary.html** - Interactive flashcard system for vocabulary learning
- **grammar.html** - Grammar lessons with interactive exercises
- **reading.html** - Reading comprehension with TOEFL-style passages
- **listening.html** - Listening exercises with audio components
- **quiz.html** - Customizable quiz system with progress tracking
- **chatbot.html** - AI-powered learning assistant interface

### JavaScript Files
- **main.js** - Core application logic and navigation
- **vocabulary.js** - Flashcard interactions and pronunciation
- **grammar.js** - Exercise validation and progress tracking
- **reading.js** - Passage navigation and question handling
- **listening.js** - Audio controls and comprehension tracking
- **quiz.js** - Quiz generation and scoring system
- **chatbot.js** - AI conversation interface and responses
- **progress.js** - User analytics and achievement tracking

### Resource Directory
- **resources/** - Images, audio files, and media assets
  - hero-education.png - Main hero image
  - background-abstract.png - Abstract background
  - unit-images/ - Topic-specific images for each unit
  - audio/ - Pronunciation and listening exercise audio
  - icons/ - Educational icons and UI elements

## Page-by-Page Breakdown

### 1. Index.html - Learning Dashboard
**Purpose**: Central hub for all learning activities
**Content**:
- Hero section with educational imagery
- Unit grid showing all 10 Global Success units
- Progress overview with visual analytics
- Quick access to recent activities
- Achievement badges and study streaks
- AI chatbot quick access

**Interactive Elements**:
- Unit selection cards with hover effects
- Progress charts using ECharts.js
- Animated counters for statistics
- Quick action buttons for different learning modes

### 2. Vocabulary.html - Flashcard System
**Purpose**: Interactive vocabulary learning with pronunciation
**Content**:
- 20 flashcards per unit with English-Vietnamese translations
- Audio pronunciation using Web Speech API
- Progress tracking for each unit
- Spaced repetition algorithm
- Visual progress indicators

**Interactive Elements**:
- Flip card animations using Anime.js
- Audio playback controls
- Progress bars and completion states
- Keyboard navigation support
- Bookmark difficult words feature

### 3. Grammar.html - Interactive Lessons
**Purpose**: Comprehensive grammar instruction with practice
**Content**:
- Grammar explanations with examples
- 4 exercise types per unit (15 questions each)
- Instant feedback and explanations
- Progress tracking and analytics
- Grammar rule reference section

**Interactive Elements**:
- Expandable lesson sections
- Multiple choice with immediate validation
- Fill-in-the-blank with real-time checking
- Drag-and-drop sentence building
- Error correction exercises

### 4. Reading.html - Comprehension Practice
**Purpose**: Reading skills development with TOEFL-style questions
**Content**:
- 4 passages per unit (2 cloze, 2 TOEFL-style)
- 7 multiple-choice questions per passage
- Reading timer and comprehension metrics
- Vocabulary highlighting tool
- Passage difficulty progression

**Interactive Elements**:
- Text highlighting and annotation
- Question side panel with navigation
- Timer functionality
- Progress tracking per passage
- Difficulty adjustment based on performance

### 5. Listening.html - Audio Comprehension
**Purpose**: Listening skills with varied exercise types
**Content**:
- 2 listening tests per unit
- True/false and multiple choice formats
- Audio controls with speed adjustment
- Transcript display options
- Comprehension scoring system

**Interactive Elements**:
- Custom audio player interface
- Question synchronization with audio
- Transcript toggle functionality
- Playback speed controls
- Progress tracking and analytics

### 6. Quiz.html - Assessment System
**Purpose**: Comprehensive testing and practice
**Content**:
- Customizable quiz generation
- 10-question practice sets
- Detailed performance analytics
- Review mode with explanations
- Adaptive difficulty adjustment

**Interactive Elements**:
- Quiz configuration interface
- Real-time scoring and feedback
- Progress visualization
- Performance analytics charts
- Achievement system integration

### 7. Chatbot.html - AI Learning Assistant
**Purpose**: Intelligent tutoring and question answering
**Content**:
- Natural language conversation interface
- Context-aware responses
- Learning strategy recommendations
- Vocabulary and grammar clarification
- Cultural context explanations

**Interactive Elements**:
- Chat interface with message history
- Voice input/output capabilities
- Context-aware suggestions
- Learning resource recommendations
- Progress-aware responses

## Technical Implementation

### Core Technologies
- **HTML5** - Semantic markup and accessibility
- **CSS3** - Modern styling with Tailwind CSS
- **JavaScript ES6+** - Interactive functionality
- **Web Speech API** - Text-to-speech for pronunciation
- **Local Storage** - Progress persistence
- **Responsive Design** - Mobile-first approach

### External Libraries
- **Anime.js** - Smooth animations and transitions
- **ECharts.js** - Data visualization and progress charts
- **p5.js** - Creative coding for educational games
- **Pixi.js** - Advanced visual effects
- **Splitting.js** - Text animation effects
- **Typed.js** - Typewriter animations
- **Splide** - Image carousels and sliders
- **Matter.js** - Physics-based interactions

### Data Structure
- **User Progress** - Completion status, scores, time spent
- **Vocabulary Database** - Words, definitions, translations, audio
- **Grammar Rules** - Explanations, examples, exercises
- **Reading Passages** - Texts, questions, answers, explanations
- **Listening Content** - Audio files, transcripts, questions
- **Quiz Questions** - Question bank with metadata
- **AI Knowledge Base** - Common questions and responses

## Educational Content Strategy

### Unit Themes (Global Success 10)
1. **Family Life** - Modern family dynamics and relationships
2. **Environment** - Environmental protection and sustainability
3. **Music** - Musical genres, instruments, and cultural impact
4. **Community Service** - Volunteering and social responsibility
5. **Inventions** - Technological innovations and their impact
6. **Gender Equality** - Diversity, inclusion, and equal rights
7. **International Organizations** - Global cooperation and diplomacy
8. **E-Learning** - Digital education and online learning
9. **Environmental Protection** - Conservation and eco-friendly practices
10. **Ecotourism** - Sustainable travel and cultural exchange

### Content Development
- **Authentic Materials** - Real-world content relevant to Vietnamese students
- **Cultural Context** - Examples and scenarios familiar to target audience
- **Progressive Difficulty** - Gradual increase in complexity across units
- **Multimodal Learning** - Visual, auditory, and kinesthetic learning styles
- **Assessment Integration** - Regular evaluation and feedback mechanisms