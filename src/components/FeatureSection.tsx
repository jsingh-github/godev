import React from 'react';
import { Button } from './ui/button';
import { Play } from 'lucide-react';

export function FeatureSection() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        
        {/* Left Content */}
        <div className="w-full lg:w-1/2">
          <div className="mb-8">
            <div className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-4">
              A New Era of Creative Work
            </div>
            <div className="h-px w-full bg-gray-300"></div>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-serif text-[#021818] leading-[1.1] mb-8">
            The support your creative team <span className="italic font-serif">has been asking for</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Gravityᴼ is your dedicated, on-call creative team to expand your production capacity and extend your team’s creative capabilities.
          </p>
          <p className="text-sm text-gray-500 mb-8">
            See us as an extension of your team, freeing you to focus on your most impactful and creative work.
          </p>
          <Button className="bg-[#021818] text-white hover:bg-[#021818]/80 rounded-full px-8 py-6 text-lg font-medium transition-transform hover:scale-105">
            Book a demo
          </Button>
        </div>

        {/* Right Video/Image */}
        <div className="w-full lg:w-1/2 relative">
          <div className="rounded-3xl overflow-hidden relative aspect-video shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1666446099995-9db038ce1787?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" 
              alt="Woman in sunlight" 
              className="w-full h-full object-cover"
            />
            
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group cursor-pointer transition-colors hover:bg-black/20">
               <div className="w-20 h-20 bg-[#021818]/90 rounded-full flex items-center justify-center backdrop-blur-sm hover:scale-110 transition-transform shadow-xl">
                 <Play className="w-8 h-8 text-white fill-white ml-1" />
               </div>
            </div>

            {/* Overlay Text */}
            <div className="absolute bottom-8 left-8 z-10">
              <h3 className="text-6xl font-serif text-[#ccff00] leading-none drop-shadow-lg tracking-tighter">
                Powered <br />
                <span className="italic font-light text-white font-serif">by AI</span>
              </h3>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
