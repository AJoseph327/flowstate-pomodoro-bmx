import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Speaker } from "./speakers";
import { TimerDisplay } from "./timer-display";
import { useCreateSession, useUpdateSession } from "@/hooks/use-sessions";

interface BoomboxProps {
  onSessionStart: () => void;
  onSessionComplete: () => void;
  onMusicConnectRequest: () => void;
}

export function Boombox({ onSessionStart, onSessionComplete, onMusicConnectRequest }: BoomboxProps) {
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [sessionId, setSessionId] = useState<number | null>(null);

  const createSession = useCreateSession();
  const updateSession = useUpdateSession();

  // Timer Logic
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isRunning && timeLeft === 0) {
      // Completed!
      handleComplete();
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const handleStart = async () => {
    if (!selectedDuration) return;
    
    // Create session in backend
    try {
      const session = await createSession.mutateAsync({
        duration: selectedDuration,
        status: "running",
        musicConnected: false
      });
      setSessionId(session.id);
      setIsRunning(true);
      setTimeLeft(selectedDuration * 60);
      onSessionStart();
      
      // Prompt for music after a short delay
      setTimeout(() => {
        onMusicConnectRequest();
      }, 1500);

    } catch (e) {
      console.error(e);
    }
  };

  const handleStop = async () => {
    setIsRunning(false);
    setSelectedDuration(null);
    if (sessionId) {
      await updateSession.mutateAsync({ id: sessionId, status: "abandoned" });
    }
  };

  const handleComplete = async () => {
    setIsRunning(false);
    if (sessionId) {
      await updateSession.mutateAsync({ 
        id: sessionId, 
        status: "completed",
        completedAt: new Date()
      });
    }
    onSessionComplete();
  };

  const handleSelectDuration = (mins: number) => {
    if (mins === 0) {
      setSelectedDuration(null);
    } else {
      setSelectedDuration(mins);
    }
  };

  return (
    <motion.div 
      layout
      className="relative z-10 flex items-center justify-center p-8 md:p-12 glass-panel rounded-[3rem] shadow-2xl shadow-black/50 border-white/5"
    >
      {/* Handle */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-1/2 h-16 rounded-t-3xl border-t-8 border-x-8 border-white/10 bg-transparent -z-10" />

      {/* Main Body */}
      <div className="flex items-center">
        <Speaker active={isRunning} side="left" />
        
        <TimerDisplay 
          duration={selectedDuration}
          timeLeft={timeLeft}
          isRunning={isRunning}
          onSelectDuration={handleSelectDuration}
          onStart={handleStart}
          onStop={handleStop}
        />
        
        <Speaker active={isRunning} side="right" />
      </div>

      {/* Feet */}
      <div className="absolute -bottom-2 left-12 w-8 h-4 bg-black/50 rounded-b-lg" />
      <div className="absolute -bottom-2 right-12 w-8 h-4 bg-black/50 rounded-b-lg" />
    </motion.div>
  );
}
