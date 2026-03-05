import React from 'react';

const brands = [
  "Coinbase", "Dropbox", "DoorDash", "Figma", "Grammarly", 
  "Intuit", "Amazon", "Vimeo", "Yahoo!", "Lyft", "Reddit", "PaloAlto"
];

export function Logos() {
  return (
    <section className="pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="text-[#555] text-lg mb-12 font-medium">
          Trusted by 500+ of the world's top brands
        </h3>
        
        <div className="flex flex-col gap-12 overflow-hidden py-4 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <style>{`
            @keyframes scroll-left {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            @keyframes scroll-right {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
            .animate-scroll-left {
              animation: scroll-left 40s linear infinite;
            }
            .animate-scroll-right {
              animation: scroll-right 40s linear infinite;
            }
          `}</style>
          
          {/* Top Row - Moves Right */}
          <div className="relative w-full overflow-hidden">
             <div className="flex gap-20 w-max animate-scroll-right hover:[animation-play-state:paused]">
                {[...brands.slice(0, 6), ...brands.slice(0, 6), ...brands.slice(0, 6), ...brands.slice(0, 6)].map((brand, idx) => (
                  <div key={`top-${brand}-${idx}`} className="text-xl md:text-2xl font-bold font-sans text-black/80 flex items-center justify-center whitespace-nowrap">
                    {brand}
                  </div>
                ))}
             </div>
          </div>

          {/* Bottom Row - Moves Left */}
          <div className="relative w-full overflow-hidden">
             <div className="flex gap-20 w-max animate-scroll-left hover:[animation-play-state:paused]">
                {[...brands.slice(6), ...brands.slice(6), ...brands.slice(6), ...brands.slice(6)].map((brand, idx) => (
                  <div key={`bottom-${brand}-${idx}`} className="text-xl md:text-2xl font-bold font-sans text-black/80 flex items-center justify-center whitespace-nowrap">
                    {brand}
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
