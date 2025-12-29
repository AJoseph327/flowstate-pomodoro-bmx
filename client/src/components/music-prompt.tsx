import { motion, AnimatePresence } from "framer-motion";
import { Music2 } from "lucide-react";
import { useState } from "react";

interface MusicPromptProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: () => void;
}

export function MusicPrompt({ isOpen, onClose, onConnect }: MusicPromptProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end justify-center pb-12 pointer-events-none"
      >
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="pointer-events-auto bg-black/80 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-2xl w-full max-w-sm mx-4"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-full text-primary">
              <Music2 size={24} />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-display font-bold text-lg">Need some tunes?</h3>
              <p className="text-white/60 text-sm mt-1 mb-4">Focus flows better with the right rhythm.</p>
              
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    window.open('https://open.spotify.com', '_blank');
                    onConnect();
                  }}
                  className="flex-1 py-2 bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold rounded-lg text-sm transition-colors"
                >
                  Spotify
                </button>
                <button
                  onClick={() => {
                    window.open('https://music.apple.com', '_blank');
                    onConnect();
                  }}
                  className="flex-1 py-2 bg-[#FA243C] hover:bg-[#fb4659] text-white font-bold rounded-lg text-sm transition-colors"
                >
                  Apple Music
                </button>
              </div>
              
              <button 
                onClick={onClose}
                className="w-full mt-3 text-xs text-white/30 hover:text-white/60 py-2"
              >
                No thanks, I prefer silence
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
