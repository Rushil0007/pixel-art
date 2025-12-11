import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProgressBar from "./ProgressBar";
import QuizOption from "./QuizOption";
import NavigationButtons from "./NavigationButtons";
import CatMascot from "./CatMascot";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

const quizData: Question[] = [
  {
    id: 1,
    question: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "What color is the sky on a clear day?",
    options: ["Green", "Blue", "Red"],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: "How many legs does a spider have?",
    options: ["6", "8", "10"],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris"],
    correctAnswer: 2,
  },
];

const QuizCard = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(quizData.length).fill(null)
  );
  const [showResults, setShowResults] = useState(false);

  const question = quizData[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];

  const handleOptionSelect = (optionIndex: number) => {
    if (showResults) return;
    
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else if (selectedAnswers.every((answer) => answer !== null)) {
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    return selectedAnswers.reduce((score, answer, index) => {
      if (answer === quizData[index].correctAnswer) {
        return score + 1;
      }
      return score;
    }, 0);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswers(new Array(quizData.length).fill(null));
    setShowResults(false);
  };

  const getMascotMessage = () => {
    if (showResults) {
      const score = calculateScore();
      const percentage = (score / quizData.length) * 100;
      if (percentage === 100) return "Purrfect!";
      if (percentage >= 75) return "Great job!";
      if (percentage >= 50) return "Nice try!";
      return "Keep learning!";
    }
    return "Best of Luck!";
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Quiz Card */}
      <motion.article
        className="quiz-card rounded-3xl p-8 md:p-12 relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        role="region"
        aria-label="Quiz interface"
      >
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl mb-4">
            <span className="quiz-title">Test Your </span>
            <span className="quiz-title-accent">Knowledge</span>
          </h1>
          <p className="quiz-subtitle text-base md:text-lg px-4 py-2 inline-block rounded-full bg-card border border-border/50">
            {showResults 
              ? `You scored ${calculateScore()} out of ${quizData.length}!`
              : "Answer all questions to see your results"
            }
          </p>
        </header>

        {/* Progress Bar */}
        <div className="mb-10">
          <ProgressBar 
            currentStep={showResults ? quizData.length : currentQuestion + 1} 
            totalSteps={quizData.length} 
          />
        </div>

        {/* Question Content */}
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4 max-w-xl mx-auto"
            >
              {/* Question */}
              <div className="quiz-question-box mb-6">
                <h2 className="text-lg md:text-xl font-semibold text-foreground">
                  {question.id}. {question.question}
                </h2>
              </div>

              {/* Options */}
              <div className="space-y-3" role="radiogroup" aria-label="Answer options">
                {question.options.map((option, index) => (
                  <QuizOption
                    key={index}
                    label={option}
                    isSelected={selectedAnswer === index}
                    onClick={() => handleOptionSelect(index)}
                    index={index}
                  />
                ))}
              </div>

              {/* Navigation */}
              <div className="pt-6">
                <NavigationButtons
                  onPrevious={handlePrevious}
                  onNext={handleNext}
                  canGoPrevious={currentQuestion > 0}
                  canGoNext={selectedAnswer !== null}
                  isLastQuestion={currentQuestion === quizData.length - 1}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center space-y-6 max-w-xl mx-auto"
            >
              {/* Score Display */}
              <div className="py-8">
                <div className="text-6xl md:text-7xl font-serif italic text-primary mb-4">
                  {calculateScore()}/{quizData.length}
                </div>
                <p className="text-muted-foreground text-lg">
                  {calculateScore() === quizData.length
                    ? "Perfect score! You're amazing!"
                    : calculateScore() >= quizData.length / 2
                    ? "Great job! Keep it up!"
                    : "Keep practicing, you'll get better!"}
                </p>
              </div>

              {/* Results Summary */}
              <div className="space-y-3 text-left">
                {quizData.map((q, index) => (
                  <div 
                    key={q.id}
                    className={`quiz-option text-left ${
                      selectedAnswers[index] === q.correctAnswer ? "correct" : "incorrect"
                    }`}
                  >
                    <span className="font-medium">{q.id}. {q.question}</span>
                    <span className="block text-sm mt-1 opacity-90">
                      Your answer: {q.options[selectedAnswers[index] ?? 0]}
                      {selectedAnswers[index] !== q.correctAnswer && (
                        <span className="ml-2">
                          (Correct: {q.options[q.correctAnswer]})
                        </span>
                      )}
                    </span>
                  </div>
                ))}
              </div>

              {/* Restart Button */}
              <motion.button
                type="button"
                className="quiz-option selected mt-6"
                onClick={handleRestart}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Try Again
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cat Mascot */}
        <CatMascot message={getMascotMessage()} />
      </motion.article>
    </div>
  );
};

export default QuizCard;
