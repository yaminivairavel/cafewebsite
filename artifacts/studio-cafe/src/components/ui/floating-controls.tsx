import { useState, useEffect } from "react";
import { Moon, Sun, Music, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "./button";

export function FloatingControls() {
  const [isDark, setIsDark] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
        <Button 
          variant="outline" 
          size="icon" 
          className="rounded-full h-12 w-12 glass-panel shadow-lg border-primary/20 text-primary-foreground"
          onClick={() => setIsMuted(!isMuted)}
        >
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Music className="h-5 w-5" />}
        </Button>
      </motion.div>
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
        <Button 
          variant="outline" 
          size="icon" 
          className="rounded-full h-12 w-12 glass-panel shadow-lg border-primary/20 text-primary-foreground"
          onClick={() => setIsDark(!isDark)}
        >
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </motion.div>
    </div>
  );
}
