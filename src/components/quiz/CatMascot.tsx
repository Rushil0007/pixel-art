import { motion } from "framer-motion";

interface CatMascotProps {
  message?: string;
}

const CatMascot = ({ message = "Best of Luck!" }: CatMascotProps) => {
  return (
    <motion.div
      className="absolute left-4 bottom-8 flex flex-col items-start"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      {/* Speech Bubble */}
      <div 
        className="speech-bubble mb-2"
        role="img"
        aria-label={`Cat mascot says: ${message}`}
      >
        <span className="font-serif italic text-foreground text-lg font-medium">
          {message}
        </span>
      </div>

      {/* Cat Paw SVG */}
      <motion.svg
        width="120"
        height="140"
        viewBox="0 0 120 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-bounce-soft"
        aria-hidden="true"
      >
        {/* Main Paw Pad - Large center pad */}
        <ellipse
          cx="60"
          cy="95"
          rx="35"
          ry="30"
          fill="hsl(350, 80%, 88%)"
          stroke="hsl(200, 15%, 75%)"
          strokeWidth="2"
          strokeDasharray="4 2"
        />
        
        {/* Toe Beans */}
        <ellipse
          cx="35"
          cy="55"
          rx="15"
          ry="18"
          fill="hsl(350, 80%, 88%)"
          stroke="hsl(200, 15%, 75%)"
          strokeWidth="2"
          strokeDasharray="4 2"
        />
        <ellipse
          cx="60"
          cy="45"
          rx="14"
          ry="17"
          fill="hsl(350, 80%, 88%)"
          stroke="hsl(200, 15%, 75%)"
          strokeWidth="2"
          strokeDasharray="4 2"
        />
        <ellipse
          cx="85"
          cy="55"
          rx="15"
          ry="18"
          fill="hsl(350, 80%, 88%)"
          stroke="hsl(200, 15%, 75%)"
          strokeWidth="2"
          strokeDasharray="4 2"
        />

        {/* Fur around the paw */}
        <path
          d="M20 70 Q10 90 15 120 Q20 135 40 138 Q60 142 80 138 Q100 135 105 120 Q110 90 100 70"
          fill="hsl(30, 25%, 96%)"
          stroke="hsl(200, 15%, 75%)"
          strokeWidth="2"
          strokeDasharray="4 2"
        />

        {/* Inner paw detail - lighter gradient effect */}
        <ellipse
          cx="60"
          cy="97"
          rx="25"
          ry="20"
          fill="hsl(350, 70%, 92%)"
          opacity="0.5"
        />
      </motion.svg>
    </motion.div>
  );
};

export default CatMascot;
