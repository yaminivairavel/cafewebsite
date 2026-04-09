import { motion } from "framer-motion";

const reviews = [
  {
    name: "Aanya S.",
    rating: 5,
    text: "Literally the dreamiest café in the city. The latte art was a work of art and the brownie? I dreamed about it for days.",
    handle: "@aanya.snaps",
    color: "from-pink-100 to-rose-50"
  },
  {
    name: "Rohan M.",
    rating: 5,
    text: "Studio Cafe is where I go when I need to feel inspired. Perfect ambience, perfect coffee, perfect everything.",
    handle: "@rohanmakes",
    color: "from-green-100 to-emerald-50"
  },
  {
    name: "Priya K.",
    rating: 4,
    text: "The outdoor seating area at golden hour is unmatched. My entire Instagram feed looks better since discovering this place.",
    handle: "@priya.captures",
    color: "from-amber-100 to-yellow-50"
  },
  {
    name: "Dev T.",
    rating: 5,
    text: "SC Classic Chicken Burger is life-changing. I'm not exaggerating. Come for the food, stay for the vibes.",
    handle: "@devtreats",
    color: "from-purple-100 to-pink-50"
  },
  {
    name: "Meera J.",
    rating: 4,
    text: "Hot Chocolate here is basically a hug in a cup. The place feels like a Studio Ghibli scene came to life.",
    handle: "@meeraj.foto",
    color: "from-blue-100 to-indigo-50"
  },
  {
    name: "Kabir R.",
    rating: 5,
    text: "Pasta Alfredo was incredible. Rich, creamy, and beautifully plated. Everything here is Insta-ready.",
    handle: "@kabirfoodie",
    color: "from-orange-100 to-red-50"
  }
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => (
        <motion.span
          key={s}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: s * 0.08, type: "spring", stiffness: 400 }}
          className={s <= rating ? "text-amber-400" : "text-gray-200"}
        >
          ★
        </motion.span>
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-28 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-secondary/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-6"
        >
          <span className="text-primary font-medium uppercase tracking-widest text-sm mb-4 block">Reviews</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            What people are <span className="text-primary italic">saying</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="flex gap-0.5 text-amber-400 text-2xl">★★★★</div>
            <div className="text-amber-400 text-2xl opacity-50">★</div>
            <span className="text-3xl font-serif font-bold text-foreground">4.4</span>
            <span className="text-muted-foreground text-sm">/ 5 from 2,000+ reviews</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30, rotate: i % 2 === 0 ? -1 : 1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, rotate: i % 2 === 0 ? -1.5 : 1.5, scale: 1.02 }}
              className={`glass-panel rounded-3xl p-6 bg-gradient-to-br ${review.color} border border-white/60`}
            >
              <StarRating rating={review.rating} />
              <p className="mt-4 text-foreground/80 text-sm leading-relaxed italic">
                "{review.text}"
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center font-serif font-bold text-primary text-sm">
                  {review.name[0]}
                </div>
                <div>
                  <div className="font-medium text-sm text-foreground">{review.name}</div>
                  <div className="text-xs text-muted-foreground">{review.handle}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
