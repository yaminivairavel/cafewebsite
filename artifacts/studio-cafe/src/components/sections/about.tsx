import { motion } from "framer-motion";
import { Leaf, Sun, Star, Heart } from "lucide-react";

const features = [
  { icon: Sun, title: "Warm Ambience", desc: "Drenched in golden hour light, every corner glows." },
  { icon: Leaf, title: "Outdoor Seating", desc: "Lush garden terrace for the perfect snap." },
  { icon: Star, title: "Premium Craft", desc: "Specialty coffee sourced from single-origin farms." },
  { icon: Heart, title: "Made with Love", desc: "Every dish crafted fresh, every day, with intention." },
];

export function AboutSection() {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(340,60%,96%)] via-transparent to-[hsl(158,25%,90%)] opacity-50 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-medium uppercase tracking-widest text-sm mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight mb-6">
              A corner of the world made for <span className="text-primary italic">dreamers</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Studio Cafe was born from a single idea: that a cup of coffee should feel like a warm hug, 
              and every meal should be a moment worth capturing. Nestled in the heart of the city, 
              our pastel-drenched space is part café, part art installation.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              From our garden terrace draped in fairy lights, to our curated playlists and hand-crafted menu, 
              every detail is designed to make you feel something. Come for the coffee, stay for the magic.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <div className="glass-panel px-6 py-4 rounded-2xl text-center">
                <div className="text-3xl font-serif font-bold text-primary">4.4</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wide">Rating</div>
              </div>
              <div className="glass-panel px-6 py-4 rounded-2xl text-center">
                <div className="text-3xl font-serif font-bold text-primary">2K+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wide">Reviews</div>
              </div>
              <div className="glass-panel px-6 py-4 rounded-2xl text-center">
                <div className="text-3xl font-serif font-bold text-primary">7yrs</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wide">Serving</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-panel rounded-3xl p-6 flex flex-col gap-3 cursor-default"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-foreground">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
