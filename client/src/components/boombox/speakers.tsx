import { motion } from "framer-motion";

interface SpeakerProps {
  active: boolean;
  side: "left" | "right";
}

export function Speaker({ active, side }: SpeakerProps) {
  return (
    <div className={`
      relative w-32 h-32 md:w-40 md:h-40 rounded-full 
      bg-black/40 border border-white/5 shadow-inner
      flex items-center justify-center
      ${side === "left" ? "mr-4 md:mr-8" : "ml-4 md:ml-8"}
    `}>
      {/* Outer Rim */}
      <div className="absolute inset-2 rounded-full border border-white/10" />
      
      {/* Cone */}
      <motion.div
        animate={active ? {
          scale: [1, 1.05, 1],
        } : {
          scale: 1
        }}
        transition={{
          duration: active ? 1.5 : 0,
          repeat: active ? Infinity : 0,
          ease: "easeInOut"
        }}
        className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-gray-800 to-black shadow-lg flex items-center justify-center"
      >
        {/* Dust Cap */}
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-900 shadow-xl border border-white/5" />
      </motion.div>

      {/* Sound Waves (Visual Only) */}
      {active && (
        <>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.3, 0], scale: 1.5 }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border border-primary/30"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.2, 0], scale: 1.8 }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
            className="absolute inset-0 rounded-full border border-primary/20"
          />
        </>
      )}
    </div>
  );
}
