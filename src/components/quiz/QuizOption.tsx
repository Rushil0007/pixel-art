import { motion } from "framer-motion";

interface QuizOptionProps {
  label: string;
  isSelected: boolean;
  isCorrect?: boolean | null;
  showResult?: boolean;
  onClick: () => void;
  index: number;
  disabled?: boolean;
}

const QuizOption = ({
  label,
  isSelected,
  isCorrect,
  showResult,
  onClick,
  index,
  disabled = false,
}: QuizOptionProps) => {
  const getOptionClass = () => {
    if (showResult && isSelected) {
      return isCorrect ? "correct" : "incorrect";
    }
    if (isSelected) {
      return "selected";
    }
    return "";
  };

  return (
    <motion.button
      type="button"
      className={`quiz-option font-medium text-base ${getOptionClass()}`}
      onClick={onClick}
      disabled={disabled}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      aria-pressed={isSelected}
      aria-label={`Answer option: ${label}${isSelected ? ", selected" : ""}`}
    >
      {label}
    </motion.button>
  );
};

export default QuizOption;
