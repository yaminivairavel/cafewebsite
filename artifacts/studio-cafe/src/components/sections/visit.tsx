import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ExternalLink, CalendarCheck } from "lucide-react";
import { Button } from "../ui/button";
import { PopularTimesSection } from "./popular-times";

const info = [
  {
    icon: MapPin,
    title: "Location",
    lines: ["12, Sunset Boulevard", "Bandra West, Mumbai 400050"]
  },
  {
    icon: Phone,
    title: "Contact",
    lines: ["+91 98765 43210", "hello@studiocafe.in"]
  },
  {
    icon: Clock,
    title: "Hours",
    lines: ["Mon – Fri: 8am – 10pm", "Sat – Sun: 9am – 11pm"]
  }
];

export function VisitSection({ onReserve }: { onReserve?: () => void }) {
  return (
    <section id="visit" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(26,80%,96%)] to-transparent opacity-60 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium uppercase tracking-widest text-sm mb-4 block">Find Us</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Come <span className="text-primary italic">visit</span> us
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A table is waiting. The coffee is ready. The light is perfect.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {info.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel rounded-2xl p-5 flex gap-4 items-start"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">{item.title}</h3>
                  {item.lines.map(line => (
                    <p key={line} className="text-sm text-muted-foreground">{line}</p>
                  ))}
                </div>
              </motion.div>
            ))}

            <div className="flex flex-wrap gap-3 pt-2">
              <Button onClick={onReserve} className="rounded-full gap-2 shadow-lg" size="lg">
                <CalendarCheck className="h-4 w-4" />
                Reserve a Table
              </Button>
              <a href="https://zomato.com" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="rounded-full gap-2 glass-panel" size="lg">
                  <ExternalLink className="h-4 w-4" />
                  View on Zomato
                </Button>
              </a>
              <a href="https://eazydiner.com" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="rounded-full gap-2 glass-panel" size="lg">
                  <ExternalLink className="h-4 w-4" />
                  EazyDiner
                </Button>
              </a>
            </div>

            <PopularTimesSection />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden shadow-xl border border-primary/10 h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5285!2d72.8336!3d19.0596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9b888ae67fd%3A0x81167a8a0b51e5f!2sBandra%20West%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "sepia(20%) saturate(80%) brightness(105%)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Studio Cafe Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
