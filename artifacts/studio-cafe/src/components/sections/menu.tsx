import { motion } from "framer-motion";
import { AspectRatio } from "../ui/aspect-ratio";

const menuItems = [
  {
    id: 1,
    name: "Artisan Pizza",
    description: "Rustic crust, fresh basil, melted mozzarella.",
    price: "$18",
    image: "/images/menu-pizza.png",
    tags: ["Bestseller", "Savory"]
  },
  {
    id: 2,
    name: "Sizzling Brownie",
    description: "Hot chocolate brownie with vanilla ice cream.",
    price: "$12",
    image: "/images/menu-brownie.png",
    tags: ["Dessert", "Sweet"]
  },
  {
    id: 3,
    name: "Cozy Hot Chocolate",
    description: "Toasted marshmallows, rich cocoa.",
    price: "$8",
    image: "/images/menu-hot-chocolate.png",
    tags: ["Hot", "Sweet"]
  },
  {
    id: 4,
    name: "Creamy Pasta Alfredo",
    description: "Rich parmesan cream sauce, fresh parsley.",
    price: "$16",
    image: "/images/menu-pasta.png",
    tags: ["Savory", "Classic"]
  },
  {
    id: 5,
    name: "SC Classic Burger",
    description: "Crispy chicken, brioche bun, signature sauce.",
    price: "$15",
    image: "/images/menu-burger.png",
    tags: ["Savory", "Signature"]
  }
];

export function MenuSection() {
  return (
    <section id="menu" className="py-24 relative z-10">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Taste the Dream</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Hand-crafted treats designed for the palate and the camera.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, rotateY: 2, rotateX: -2 }}
              className="group relative rounded-3xl overflow-hidden glass-panel perspective-1000"
            >
              <AspectRatio ratio={4/3}>
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
              </AspectRatio>
              
              <div className="absolute top-4 left-4 flex gap-2">
                {item.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/80 dark:bg-black/80 backdrop-blur-md text-xs font-medium rounded-full text-foreground">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="p-6 relative bg-background/50 backdrop-blur-sm dark:bg-background/80">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors">{item.name}</h3>
                  <span className="font-bold text-primary">{item.price}</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
