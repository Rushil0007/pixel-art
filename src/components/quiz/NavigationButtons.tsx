import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface NavigationButtonsProps {
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
  isLastQuestion?: boolean;
}

const NavigationButtons = ({
  onPrevious,
  onNext,
  canGoPrevious,
  canGoNext,
  isLastQuestion = false,
}: NavigationButtonsProps) => {
  return (
    <div className="flex items-center gap-3 justify-end">
      <motion.button
        type="button"
        className="quiz-nav-button"
        onClick={onPrevious}
        disabled={!canGoPrevious}
        whileHover={canGoPrevious ? { scale: 1.05 } : {}}
        whileTap={canGoPrevious ? { scale: 0.95 } : {}}
        aria-label="Previous question"
      >
        <ChevronLeft 
          className={`w-5 h-5 ${canGoPrevious ? "text-foreground" : "text-muted-foreground"}`} 
          aria-hidden="true"
        />
      </motion.button>
      
      <motion.button
        type="button"
        className="quiz-nav-button"
        onClick={onNext}
        disabled={!canGoNext}
        whileHover={canGoNext ? { scale: 1.05 } : {}}
        whileTap={canGoNext ? { scale: 0.95 } : {}}
        aria-label={isLastQuestion ? "Submit quiz" : "Next question"}
      >
        <ChevronRight 
          className={`w-5 h-5 ${canGoNext ? "text-foreground" : "text-muted-foreground"}`}
          aria-hidden="true"
        />
      </motion.button>
    </div>
  );
};

export default NavigationButtons;
