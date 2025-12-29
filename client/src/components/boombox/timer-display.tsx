import { motion, AnimatePresence } from "framer-motion";

interface TimerDisplayProps {
  duration: number | null;
  timeLeft: number;
  isRunning: boolean;
  onSelectDuration: (mins: number) => void;
  onStart: () => void;
  onStop: () => void;
}

const DURATIONS = [25, 45, 55];

export function TimerDisplay({ 
  duration, 
  timeLeft, 
  isRunning, 
  onSelectDuration,
  onStart,
  onStop
}: TimerDisplayProps) {

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center w-64 h-48 md:w-80 md:h-56 bg-black/60 rounded-xl border border-white/10 shadow-inner p-6 relative overflow-hidden">
      
      {/* LCD Screen Glare */}
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/5 to-transparent pointer-events-none" />

      <AnimatePresence mode="wait">
        {!isRunning && !duration ? (
          <motion.div
            key="selection"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full h-full flex flex-col justify-between"
          >
            <h3 className="text-white/50 text-xs font-mono uppercase tracking-widest text-center mb-2">Select Duration</h3>
            <div className="flex justify-between items-center gap-2">
              {DURATIONS.map((min) => (
                <button
                  key={min}
                  onClick={() => onSelectDuration(min)}
                  className="w-16 h-16 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-display text-lg font-bold transition-all hover:scale-105 active:scale-95 flex items-center justify-center group"
                >
                  <span className="group-hover:text-primary transition-colors">{min}</span>
                </button>
              ))}
            </div>
          </motion.div>
        ) : !isRunning && duration ? (
          <motion.div
            key="ready"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center"
          >
            <div className="text-6xl font-mono text-primary font-bold tracking-tighter tabular-nums drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              {duration}:00
            </div>
            <div className="mt-6 flex gap-4">
              <button 
                onClick={() => onSelectDuration(0)} // Reset
                className="text-xs text-white/50 hover:text-white uppercase tracking-widest px-4 py-2"
              >
                Back
              </button>
              <button
                onClick={onStart}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-full font-bold text-sm tracking-wide shadow-lg hover:shadow-primary/50 hover:scale-105 active:scale-95 transition-all"
              >
                START
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="timer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center h-full"
          >
             <div className="text-7xl font-mono text-white font-bold tracking-tighter tabular-nums drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
              {formatTime(timeLeft)}
            </div>
            <button
              onClick={onStop}
              className="mt-4 text-xs text-red-400/50 hover:text-red-400 uppercase tracking-widest transition-colors"
            >
              Give Up
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
