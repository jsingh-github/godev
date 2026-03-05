import React from 'react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

const column1 = [
  "https://images.unsplash.com/photo-1760360059358-d5885a1d735c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", // Social/Phone
  "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800", // Magazine/Book
  "https://images.unsplash.com/photo-1551533771-aaf659cf45b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", // Tablet Art
];

const column2 = [
  "https://images.unsplash.com/photo-1617196034183-421b4917c92d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", // Sushi
  "https://images.unsplash.com/photo-1695634365014-7debec896789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", // Branding
  "https://images.unsplash.com/photo-1750056393326-8feed2a1c34f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", // App UI
];

const column3 = [
  "https://images.unsplash.com/photo-1668068978018-73c2c0fbbd8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", // 3D Art
  "https://images.unsplash.com/photo-1595079676601-f1adf5be5dee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", // Fintech App
  "https://images.unsplash.com/photo-1558655146-d09347e0f766?auto=format&fit=crop&q=80&w=800", // Minimalist
];

function MarqueeColumn({ images, direction = "up", duration = 20 }: { images: string[], direction?: "up" | "down", duration?: number }) {
  // We duplicate images to ensure seamless loop
  const duplicatedImages = [...images, ...images, ...images];
  
  return (
    <div className="flex-1 relative h-[150%] -mt-20">
      <motion.div
        className="flex flex-col gap-4"
        animate={{
          y: direction === "up" ? ["0%", "-33.33%"] : ["-33.33%", "0%"],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: duration,
        }}
      >
        {duplicatedImages.map((src, idx) => (
          <div key={idx} className="relative rounded-2xl overflow-hidden shrink-0">
            <img
              src={src}
              alt={`Gallery item ${idx}`}
              className="w-full h-auto object-cover"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="bg-[#021818] min-h-screen pt-32 md:pt-40 pb-16 px-6 md:px-12 lg:px-20 flex flex-col lg:flex-row items-center gap-12 overflow-hidden">
      {/* Left Content */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center z-10 lg:pr-12">
        <h1 className="text-5xl md:text-7xl font-serif text-white leading-[1.1] mb-6">
          Possibility Grows <br />
          <span className="italic font-light text-[#bfe0a8]">- The Deeper you GO</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed mb-8">
          Gravityᴼ AI Agency is built on a simple belief: clarity comes before technology. We don’t rush into tools, trends, or models—instead, we ground ourselves in a deep understanding of your business, your processes, and the outcomes that truly matter. By staying centered and intentional, we strip away complexity and bring forward the insights that genuinely drive value.
        </p>
        <div>
          <Button className="bg-[#ccff00] text-black hover:bg-[#b3e600] rounded-full px-8 py-6 text-lg font-medium transition-transform hover:scale-105">
            Book a demo
          </Button>
        </div>
      </div>

      {/* Right Visual (Animated Columns) */}
      <div className="w-full lg:w-1/2 h-[600px] lg:h-[800px] relative mask-linear-fade overflow-hidden">
        <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-[#021818] via-transparent to-[#021818] h-full w-full"></div>
         {/* Masking gradients at top and bottom specifically to hide edges */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#021818] to-transparent z-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#021818] to-transparent z-20 pointer-events-none" />

        <div className="grid grid-cols-3 gap-4 h-full rotate-[-5deg] scale-110 origin-center translate-x-4">
            <MarqueeColumn images={column1} direction="up" duration={25} />
            <MarqueeColumn images={column2} direction="down" duration={30} />
            <MarqueeColumn images={column3} direction="up" duration={28} />
        </div>
      </div>
    </section>
  );
}
