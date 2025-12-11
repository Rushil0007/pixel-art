import { motion } from "framer-motion";
import { useState } from "react";

interface CatMascotProps {
  message?: string;
}

const CatMascot = ({ message = "Best of Luck!" }: CatMascotProps) => {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      className="absolute bottom-8 left-8 flex flex-col items-start gap-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
    >
      {/* Speech Bubble */}
      <div 
        className="speech-bubble speech-bubble-left"
        role="img"
        aria-label={`Mascot says: ${message}`}
      >
        <p className="text-sm font-medium text-foreground">
          {message}
        </p>
      </div>
      
      {/* Mascot GIF */}
      <motion.div
        className="w-24 h-24 bg-white rounded-lg flex items-center justify-center"
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {!imageError ? (
          <img
            src="/mascot.gif"
            alt="Mascot animation"
            className="w-full h-full object-contain"
            onError={(e) => {
              console.error("❌ Failed to load GIF from:", e.currentTarget.src);
              setImageError(true);
            }}
          />
        ) : (
          <div className="text-xs text-red-500 p-2 text-center">
            GIF not found. Check public folder.
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default CatMascot;
export { CatMascot };
