import { motion } from "framer-motion";
import { useState } from "react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80",
    alt: "Latte art in a warm café",
    span: "col-span-2 row-span-2"
  },
  {
    src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&q=80",
    alt: "Cozy café interior",
    span: ""
  },
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
    alt: "Pizza fresh out of oven",
    span: ""
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    alt: "Artisan food spread",
    span: "col-span-2"
  },
  {
    src: "https://images.unsplash.com/photo-1497636577773-f1231844b336?w=400&q=80",
    alt: "Brownie dessert",
    span: ""
  },
  {
    src: "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=400&q=80",
    alt: "Hot chocolate with marshmallows",
    span: ""
  },
  {
    src: "https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=400&q=80",
    alt: "Pasta Alfredo",
    span: ""
  },
  {
    src: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80",
    alt: "Burger",
    span: ""
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80",
    alt: "Café ambience",
    span: "col-span-2"
  }
];

export function GallerySection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-28 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium uppercase tracking-widest text-sm mb-4 block">Gallery</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Made for the <span className="text-primary italic">feed</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Every dish, every corner, every sip — curated to be photographed.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[180px]">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${img.span}`}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
            >
              <motion.img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
                animate={{ scale: hovered === i ? 1.1 : 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
              <motion.div
                className="absolute inset-0 bg-primary/20 backdrop-blur-[1px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: hovered === i ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: hovered === i ? 1 : 0, y: hovered === i ? 0 : 10 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-white text-sm font-medium bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
                  {img.alt}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
