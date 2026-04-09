import { Suspense, useRef } from "react";
import { motion } from "framer-motion";

const floatingItems = [
  { emoji: "☕", x: "10%", y: "20%", delay: 0, size: "text-5xl" },
  { emoji: "🍰", x: "85%", y: "15%", delay: 0.5, size: "text-4xl" },
  { emoji: "🍕", x: "75%", y: "60%", delay: 1, size: "text-5xl" },
  { emoji: "✨", x: "20%", y: "70%", delay: 0.3, size: "text-3xl" },
  { emoji: "🍫", x: "50%", y: "80%", delay: 0.8, size: "text-4xl" },
  { emoji: "✨", x: "90%", y: "75%", delay: 1.2, size: "text-2xl" },
  { emoji: "🫧", x: "5%", y: "50%", delay: 0.6, size: "text-3xl" },
  { emoji: "✨", x: "60%", y: "10%", delay: 1.5, size: "text-2xl" },
  { emoji: "🌿", x: "40%", y: "90%", delay: 0.4, size: "text-4xl" },
];

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-[hsl(340,60%,92%)] via-[hsl(36,100%,94%)] to-[hsl(158,25%,88%)] opacity-80" />
      
      {floatingItems.map((item, i) => (
        <motion.div
          key={i}
          className={`absolute select-none ${item.size}`}
          style={{ left: item.x, top: item.y }}
          animate={{
            y: [-12, 12, -12],
            x: [-5, 5, -5],
            rotate: [-5, 5, -5],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut",
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/10 blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-secondary/20 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full bg-accent/10 blur-3xl -translate-x-1/2 -translate-y-1/2"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </div>
  );
}
