import { useState } from "react";
import { ImmersiveBackground } from "@/components/immersive-background";
import { Boombox } from "@/components/boombox";
import { MotivationalBubble } from "@/components/motivational-bubble";
import { MusicPrompt } from "@/components/music-prompt";
import { useRecentSessions } from "@/hooks/use-sessions";
import { format } from "date-fns";
import { Trophy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [sessionActive, setSessionActive] = useState(false);
  const [showMusicPrompt, setShowMusicPrompt] = useState(false);
  const [musicConnected, setMusicConnected] = useState(false);
  
  const { data: recentSessions } = useRecentSessions();

  const handleSessionStart = () => {
    setSessionActive(true);
  };

  const handleSessionComplete = () => {
    setSessionActive(false);
    setMusicConnected(false);
    // Could add a completion confetti or modal here
  };

  const completedCount = recentSessions?.filter(s => s.status === 'completed').length || 0;

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center p-4">
      <ImmersiveBackground />

      {/* Header / Stats */}
      <div className="absolute top-6 left-6 md:top-12 md:left-12 z-20">
        <h1 className="text-3xl font-display font-bold text-white tracking-tighter mix-blend-overlay">FlowState</h1>
      </div>

      <div className="absolute top-6 right-6 md:top-12 md:right-12 z-20 flex gap-4">
        <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 text-white/80">
          <Trophy size={16} className="text-accent" />
          <span className="font-mono font-bold">{completedCount}</span>
          <span className="text-xs uppercase opacity-50 hidden md:inline">Sessions</span>
        </div>
      </div>

      {/* Main Interaction Area */}
      <div className="relative w-full max-w-4xl flex items-center justify-center">
        <MotivationalBubble active={sessionActive} />
        
        <Boombox 
          onSessionStart={handleSessionStart}
          onSessionComplete={handleSessionComplete}
          onMusicConnectRequest={() => setShowMusicPrompt(true)}
        />
        
        {/* Floating music notes if music is connected */}
        <AnimatePresence>
          {musicConnected && sessionActive && (
            <div className="absolute inset-0 pointer-events-none -z-10">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 0, x: 0 }}
                  animate={{ 
                    opacity: [0, 0.6, 0], 
                    y: -100 - Math.random() * 100,
                    x: (Math.random() - 0.5) * 100
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeOut"
                  }}
                  className="absolute text-primary/40 text-4xl"
                  style={{
                    left: i % 2 === 0 ? '20%' : '80%', // Come from speaker areas
                    top: '50%'
                  }}
                >
                  ♪
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      <MusicPrompt 
        isOpen={showMusicPrompt} 
        onClose={() => setShowMusicPrompt(false)}
        onConnect={() => {
          setMusicConnected(true);
          setShowMusicPrompt(false);
        }}
      />

      {/* Footer Text */}
      <motion.div 
        animate={{ opacity: sessionActive ? 0 : 1 }}
        className="absolute bottom-8 text-white/20 text-sm font-mono uppercase tracking-widest text-center"
      >
        Design your focus
      </motion.div>
    </div>
  );
}
