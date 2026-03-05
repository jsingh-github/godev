import React from 'react';

export function FlexSection() {
  return (
    <section className="bg-[#021818] py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase block mb-4">
            Made to Flex
          </span>
          <h2 className="text-3xl md:text-5xl text-white leading-tight max-w-4xl mx-auto font-medium">
            Supertalented. Superfast. Super responsive. Work with a global team that's purposefully{' '}
            <span className="font-serif italic text-[#bfe0a8]">made to keep up with you.</span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="group flex flex-col rounded-3xl overflow-hidden">
            <div className="aspect-video md:aspect-square overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1650523853505-29db378c3298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" 
                alt="Creative talent" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="bg-[#2c4a44] p-8 min-h-[120px] flex items-center">
              <p className="text-[#bfe0a8] text-2xl text-left leading-snug">
                Top <span className="font-serif italic">global creative talent</span>
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group flex flex-col rounded-3xl overflow-hidden">
            <div className="aspect-video md:aspect-square overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1737358054558-2d1d81018bb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" 
                alt="Working on laptop" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="bg-[#ebece7] p-8 min-h-[120px] flex items-center">
              <p className="text-[#021818] text-2xl text-left leading-snug">
                <span className="font-serif italic">Ultra-fast</span> turnaround times
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group flex flex-col rounded-3xl overflow-hidden">
            <div className="aspect-video md:aspect-square overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1642247919469-70d3a031df17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" 
                alt="Mobile app design" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="bg-[#ccff00] p-8 min-h-[120px] flex items-center">
              <p className="text-[#021818] text-2xl text-left leading-snug">
                <span className="font-serif italic">Flexible</span> subscription model
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
