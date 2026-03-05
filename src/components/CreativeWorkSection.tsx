import React from 'react';
import { motion } from 'motion/react';

const workItems = [
  {
    title: "Video Production",
    image: "https://images.unsplash.com/photo-1578852799294-cf61faaec83c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  },
  {
    title: "Marketing Strategy",
    image: "https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  },
  {
    title: "Presentation Design",
    image: "https://images.unsplash.com/photo-1762341114803-a797c44649f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  },
  {
    title: "Illustration Design",
    image: "https://images.unsplash.com/photo-1662826317145-7c3359974034?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  },
  {
    title: "Branding",
    image: "https://images.unsplash.com/photo-1764601841377-2fd86c9fd8bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  }
];

export function CreativeWorkSection() {
  // Duplicate items for seamless loop
  const duplicatedItems = [...workItems, ...workItems, ...workItems];

  return (
    <section className="bg-[#f9f9f7] py-24 overflow-hidden border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-16">
        <span className="text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase block mb-4">
          Easy & Hassle-free
        </span>
        <h2 className="text-4xl md:text-6xl text-[#021818] leading-[1.1] max-w-4xl font-serif">
          Every type of creative work you'll <br />
          ever need, <span className="italic text-gray-400">and more</span>
        </h2>
      </div>

      <div className="relative w-full">
        <motion.div
          className="flex gap-6 pl-6"
          animate={{
            x: ["0%", "-33.33%"],
          }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 30,
          }}
          style={{ width: "fit-content" }}
        >
          {duplicatedItems.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="relative w-[300px] md:w-[400px] aspect-[4/5] rounded-2xl overflow-hidden shrink-0 group cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-6 left-6 right-6">
                 <h3 className="text-white text-2xl md:text-3xl font-light drop-shadow-md">
                    {item.title.split(" ")[0]} <span className="font-medium">{item.title.split(" ").slice(1).join(" ")}</span>
                 </h3>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
