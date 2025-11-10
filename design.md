# English Learning App - Design Style Guide

## Design Philosophy

### Visual Language
- **Educational Modernism**: Clean, professional aesthetic that inspires confidence in learning
- **Cultural Sensitivity**: Design elements that resonate with Vietnamese students while maintaining international appeal
- **Accessibility First**: High contrast ratios, clear typography, and intuitive navigation for all learners
- **Progressive Enhancement**: Core functionality works without JavaScript, enhanced with modern interactions

### Color Palette
- **Primary**: Deep Ocean Blue (#1e3a8a) - Trust, knowledge, stability
- **Secondary**: Warm Coral (#f97316) - Energy, engagement, progress
- **Accent**: Sage Green (#059669) - Growth, success, completion
- **Neutral**: Soft Gray (#f8fafc) - Clean background, readability
- **Text**: Charcoal (#1f2937) - High contrast, professional
- **Success**: Emerald (#10b981) - Achievement, correct answers
- **Warning**: Amber (#f59e0b) - Attention, review needed

### Typography
- **Display Font**: "Inter" - Modern, clean, highly legible for headings
- **Body Font**: "Source Sans Pro" - Excellent readability for extended reading
- **Monospace**: "JetBrains Mono" - Code examples and phonetic transcriptions
- **Font Sizes**: 
  - H1: 2.5rem (40px) - Main headings
  - H2: 2rem (32px) - Section titles
  - H3: 1.5rem (24px) - Subsections
  - Body: 1rem (16px) - Standard text
  - Small: 0.875rem (14px) - Captions, metadata

## Visual Effects & Animations

### Core Libraries Integration
- **Anime.js**: Smooth card transitions, progress animations, micro-interactions
- **ECharts.js**: Progress visualization, performance analytics, learning curves
- **p5.js**: Interactive vocabulary games, creative learning elements
- **Pixi.js**: Advanced visual effects for achievement celebrations
- **Splitting.js**: Text reveal animations for vocabulary introduction
- **Typed.js**: Typewriter effect for AI chatbot responses
- **Splide**: Image carousels for cultural content
- **Matter.js**: Physics-based interactions for vocabulary games

### Animation Principles
- **Subtle Motion**: All animations serve functional purposes
- **Performance First**: 60fps animations with hardware acceleration
- **Reduced Motion**: Respect user preferences for accessibility
- **Purposeful Timing**: 200-400ms for UI transitions, 600ms for content reveals

### Header Effects
- **Gradient Flow**: Subtle animated gradient background using CSS custom properties
- **Floating Elements**: Gentle floating animation for decorative educational icons
- **Progress Visualization**: Real-time progress indicators with smooth transitions

### Interactive Elements
- **Card Hover**: 3D tilt effect with shadow expansion
- **Button States**: Color morphing with gentle glow on hover
- **Form Focus**: Input field highlighting with smooth border transitions
- **Loading States**: Skeleton screens and progress indicators

### Background Design
- **Consistent Base**: Soft gray (#f8fafc) throughout all pages
- **Decorative Patterns**: Subtle geometric patterns in header areas
- **No Gradients**: Solid colors only, maintaining professional appearance
- **Visual Hierarchy**: Content differentiation through spacing and typography

## Layout & Structure

### Grid System
- **Container**: Max-width 1200px, centered with responsive padding
- **Columns**: CSS Grid with 12-column layout for complex arrangements
- **Breakpoints**: 
  - Mobile: 320px-768px
  - Tablet: 768px-1024px
  - Desktop: 1024px+

### Spacing Scale
- **Base Unit**: 8px
- **Scale**: 8px, 16px, 24px, 32px, 48px, 64px, 96px
- **Vertical Rhythm**: Consistent 24px baseline grid
- **Component Spacing**: Generous whitespace for clarity

### Component Design
- **Cards**: Subtle shadows, rounded corners (8px), clean borders
- **Buttons**: Consistent padding, clear hierarchy, accessible contrast
- **Forms**: Clear labels, helpful validation, logical tab order
- **Navigation**: Intuitive hierarchy, breadcrumb trails, search functionality

## Educational Content Styling

### Flashcards
- **Clean Design**: Minimal visual noise, focus on content
- **Typography**: Large, clear fonts for easy reading
- **Color Coding**: Subtle background colors for different difficulty levels
- **Interactive States**: Clear visual feedback for all interactions

### Exercise Interfaces
- **Question Layout**: Clear separation between questions and options
- **Progress Indicators**: Visual feedback on completion status
- **Feedback States**: Immediate visual response to user actions
- **Accessibility**: High contrast, keyboard navigation, screen reader support

### Progress Visualization
- **Charts**: Clean, minimal design using ECharts.js
- **Color Usage**: Consistent with brand palette, meaningful color coding
- **Data Density**: Balanced information display without overwhelming users
- **Responsive**: Adapts to different screen sizes gracefully

## Cultural Considerations

### Vietnamese Student Preferences
- **Clean Aesthetics**: Preference for organized, uncluttered interfaces
- **Achievement Focus**: Visual celebration of learning milestones
- **Community Elements**: Subtle social learning features
- **Mobile-First**: High mobile usage requires responsive design priority

### Educational Context
- **Professional Appearance**: Builds trust with students and parents
- **Gamification Elements**: Subtle game mechanics to maintain engagement
- **Progress Tracking**: Clear visualization of learning journey
- **Accessibility**: Inclusive design for diverse learning needs