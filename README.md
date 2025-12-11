# Quiz Application

A modern, accessible quiz application built with React and TypeScript.

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ and npm installed on your machine

### Installation

```bash
# Navigate to project directory
cd keen-pixel-art

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 🛠️ Tech Stack

- **React 18** - Frontend library
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## ✨ Key Features Implemented

### Core Functionality
- **Multi-step Quiz Flow**: Navigate through 4 questions with progress tracking
- **Interactive Answer Selection**: Click to select answers with visual feedback
- **Progress Indicator**: Visual progress bar showing quiz completion
- **Score Calculation**: Automatic scoring and results display
- **Navigation Controls**: Previous/Next buttons with proper state management

### Design & UX
- **Responsive Layout**: Optimized for desktop screens (1024px+)
- **Smooth Animations**: Page transitions and element animations with Framer Motion
- **Visual Feedback**: Hover, focus, and selected states for all interactive elements
- **Custom Typography**: Playfair Display for headings, Inter for body text
- **Modern UI**: Glassmorphism card effect with gradient background

### Accessibility (WCAG 2.1 AA)
- **Semantic HTML**: Proper use of semantic elements
- **Keyboard Navigation**: Full keyboard support with visible focus indicators
- **ARIA Attributes**: Proper labeling for screen readers
- **Color Contrast**: All text meets AA contrast requirements
- **Reduced Motion**: Respects user's motion preferences
- **Screen Reader Support**: Descriptive labels and announcements

## 📋 Assumptions Made

1. **Desktop-First Design**: Application is optimized for desktop screens (1024px and above). Mobile responsiveness was not implemented as it wasn't specified in requirements.

2. **Static Quiz Data**: Questions and answers are hardcoded in the component. No backend API or database integration is required.

3. **No User Authentication**: The application doesn't require user login or session management.

4. **Single Quiz Instance**: Implementation supports one quiz at a time. No multi-quiz system or quiz selection screen.

5. **No Data Persistence**: Quiz progress and results are not saved between sessions. Refreshing the page resets the quiz.

6. **Modern Browsers**: Application targets modern browsers with ES6+ support (Chrome, Firefox, Safari, Edge).

7. **English Language Only**: All content is in English with no internationalization support.

## ⏱️ Time Spent on Assignment

**Total Time: ~8-10 hours**

Breakdown:
- Initial setup and project structure: 1 hour
- Component development and quiz logic: 3-4 hours
- Styling and animations: 2-3 hours
- Accessibility implementation: 1-2 hours
- Testing and refinements: 1 hour

## 🏗️ Project Structure

```
/src
  /components
    /quiz
      - QuizCard.tsx           # Main quiz container
      - QuizOption.tsx         # Answer option component
      - ProgressBar.tsx        # Progress indicator
      - NavigationButtons.tsx  # Navigation controls
      - CatMascot.tsx          # Animated mascot
    /ui                        # Reusable UI components
  /pages
    - Index.tsx                # Main quiz page
  /hooks                       # Custom React hooks
  /lib                         # Utility functions
  - App.tsx                    # Application root
  - main.tsx                   # Entry point
```

## 📄 License

MIT
