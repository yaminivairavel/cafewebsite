import { motion } from "framer-motion";

const hours = [
  { hour: "8am", level: 20 },
  { hour: "9am", level: 35 },
  { hour: "10am", level: 55 },
  { hour: "11am", level: 70 },
  { hour: "12pm", level: 95 },
  { hour: "1pm", level: 100 },
  { hour: "2pm", level: 80 },
  { hour: "3pm", level: 60 },
  { hour: "4pm", level: 75 },
  { hour: "5pm", level: 90 },
  { hour: "6pm", level: 85 },
  { hour: "7pm", level: 65 },
  { hour: "8pm", level: 40 },
  { hour: "9pm", level: 20 },
];

const currentHour = new Date().getHours();
const currentIndex = Math.max(0, Math.min(currentHour - 8, hours.length - 1));
const currentLevel = hours[currentIndex]?.level ?? 40;

function getBusyness(level: number) {
  if (level < 40) return { label: "Not too busy", color: "text-emerald-500" };
  if (level < 70) return { label: "Moderately busy", color: "text-amber-500" };
  return { label: "Usually a wait", color: "text-rose-500" };
}

const busyness = getBusyness(currentLevel);

export function PopularTimesSection() {
  return (
    <div className="glass-panel rounded-3xl p-6 mt-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-serif font-bold text-foreground text-lg">Popular Times</h3>
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-2 h-2 rounded-full bg-emerald-500"
          />
          <span className={`text-sm font-medium ${busyness.color}`}>{busyness.label} right now</span>
        </div>
      </div>
      <div className="flex items-end gap-1 h-20">
        {hours.map((h, i) => (
          <div key={h.hour} className="flex flex-col items-center gap-1 flex-1">
            <motion.div
              className={`w-full rounded-t-sm ${i === currentIndex ? 'bg-primary' : 'bg-primary/25'}`}
              initial={{ height: 0 }}
              whileInView={{ height: `${h.level}%` }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.5, ease: "easeOut" }}
            />
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-muted-foreground">8am</span>
        <span className="text-xs text-muted-foreground">1pm</span>
        <span className="text-xs text-muted-foreground">9pm</span>
      </div>
    </div>
  );
}
