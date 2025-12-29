import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const MESSAGES = [
  "Stay here.",
  "Just breathe.",
  "You're doing great.",
  "Focus flows where energy goes.",
  "One step at a time.",
  "Keep the rhythm.",
  "Don't stop now."
];

interface MotivationalBubbleProps {
  active: boolean;
}

export function MotivationalBubble({ active }: MotivationalBubbleProps) {
  const [message, setMessage] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!active) {
      setIsVisible(false);
      return;
    }

    const interval = setInterval(() => {
      // Pick random message
      const randomMsg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
      setMessage(randomMsg);
      setIsVisible(true);

      // Hide after 5 seconds
      setTimeout(() => setIsVisible(false), 5000);
    }, 180000); // Every 3 minutes

    return () => clearInterval(interval);
  }, [active]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.8 }}
          className="absolute -top-24 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="bg-white text-black px-6 py-4 rounded-2xl rounded-bl-none shadow-xl font-display font-medium text-lg relative max-w-xs text-center">
            {message}
            {/* Bubble Tail */}
            <div className="absolute -bottom-2 left-0 w-4 h-4 bg-white clip-path-polygon-[0_0,100%_0,0_100%]" 
                 style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
