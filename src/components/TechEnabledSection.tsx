import React from 'react';
import { Button } from './ui/button';
import { FileText, MessageSquare, Binoculars, Star, Download, MoreHorizontal, Slack } from 'lucide-react';

export function TechEnabledSection() {
  return (
    <section className="bg-[#f9f9f7] py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 mb-16">
          <h2 className="text-4xl md:text-6xl text-[#021818] leading-[1.1] max-w-2xl font-medium">
            Tech enabled and made to <span className="font-serif italic font-light">work for you.</span>
          </h2>
          <div className="max-w-sm flex flex-col gap-6">
            <p className="text-gray-600 text-lg leading-relaxed">
              No matter your creative need, submitting and managing a project is effortless.
            </p>
            <Button className="bg-[#021818] text-white rounded-full px-8 py-6 w-fit hover:bg-black/90">
              Learn more
            </Button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-min">
          
          {/* Card 1: Brief & Review (Lime) */}
          <div className="bg-[#ccff00] rounded-3xl p-8 flex flex-col min-h-[450px] md:h-[500px] relative overflow-hidden group">
            <div className="flex flex-col gap-4 z-10">
              <FileText className="w-8 h-8 text-[#021818]" strokeWidth={1.5} />
              <h3 className="text-2xl md:text-3xl text-[#021818] leading-tight">
                From brief to review and sign off.
              </h3>
              <p className="text-[#021818]/80 text-sm md:text-base leading-relaxed max-w-xs">
                Welcome to Gravityᴼ. Quickly submit a brief, review in platform, keep track of usage and more in one easy place.
              </p>
            </div>
            
            {/* UI Mockup */}
            <div className="absolute bottom-8 left-8 right-8 bg-white rounded-xl shadow-lg p-4 transform transition-transform duration-500 group-hover:-translate-y-2">
              <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
                <span className="font-semibold text-sm">Final designs</span>
                <div className="bg-[#021818] text-white text-[10px] px-2 py-1 rounded-full">Download all</div>
              </div>
              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <div key={i} className="flex items-center justify-between gap-3">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-md flex items-center justify-center text-xs text-gray-400">Img</div>
                        <div className="flex flex-col">
                            <div className="w-32 h-2 bg-gray-200 rounded-full mb-1"></div>
                            <div className="w-20 h-2 bg-gray-100 rounded-full"></div>
                        </div>
                     </div>
                     <div className="w-12 h-6 bg-gray-100 rounded-full"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Integration (Landscape) */}
          <div className="bg-gray-100 rounded-3xl p-8 flex flex-col min-h-[450px] md:h-[500px] relative overflow-hidden group">
             <img 
                src="https://images.unsplash.com/photo-1596009849054-ce0bf138de5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" 
                alt="Landscape" 
                className="absolute inset-0 w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent" />
             
             <div className="flex flex-col gap-4 z-10 relative">
              <MessageSquare className="w-8 h-8 text-[#021818]" strokeWidth={1.5} />
              <h3 className="text-2xl md:text-3xl text-[#021818] leading-tight">
                Integrate with your favorite platforms.
              </h3>
              <p className="text-[#021818] text-sm md:text-base leading-relaxed max-w-xs font-medium">
                Already using platforms like Asana/Jira/Slack? They integrate too.
              </p>
            </div>

            {/* Slack Notification Mockup */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[90%] bg-white/90 backdrop-blur-sm rounded-lg shadow-xl p-4 transform transition-transform duration-500 group-hover:scale-105 border border-white/50">
                <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-[#4A154B] rounded flex items-center justify-center shrink-0">
                        <Slack className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-xs">Gravityᴼ App</span>
                            <span className="bg-gray-200 text-[9px] px-1 rounded text-gray-500">APP</span>
                            <span className="text-[10px] text-gray-400">11:22 AM</span>
                        </div>
                        <p className="text-xs text-gray-800">
                            <span className="text-green-600 font-medium">✓ John Smith</span> marked <a href="#" className="text-blue-500 hover:underline">this asset</a> as approved
                        </p>
                        <p className="text-[10px] text-gray-400 mt-1">Brochure.png (40KB)</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Card 3: Organize (Tall - Spans 2 rows on Desktop visually, but grid layout is tricky. 
              In bento grids, usually this is a row span. 
              Let's check the image again. 
              The "Learn from customers" is wide (2 cols) and sits under the first two.
              This tall card sits on the right and spans the height of both rows.
           */}
          <div className="md:col-span-1 md:row-span-2 bg-[#021818] rounded-3xl relative overflow-hidden group min-h-[500px] md:min-h-full">
             <img 
                src="https://images.unsplash.com/photo-1692521727030-ee0b417972f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" 
                alt="Hand holding phone" 
                className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60" />
             
             <div className="flex flex-col gap-4 z-10 relative p-8">
              <Binoculars className="w-8 h-8 text-white" strokeWidth={1.5} />
              <h3 className="text-2xl md:text-3xl text-white leading-tight">
                Organize and share all your brand assets
              </h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xs">
                Stop searching—store and organize everything on our platform.
              </p>
            </div>
            
            {/* Phone UI Content Mockup (Overlay on the phone in image? 
                The image already has a phone. We might not be able to perfectly align UI on the phone screen in the image.
                We will rely on the image's aesthetic or add a floating element if needed.
                The image chosen "Hand holding iphone" usually has a blank screen or generic content.
                Let's add a subtle overlay on the bottom to simulate app interaction.
            */}
            <div className="absolute bottom-8 left-8 right-8">
                {/* Decorative element */}
            </div>
          </div>

          {/* Card 4: Learn (Wide - Spans 2 cols) */}
          <div className="md:col-span-2 bg-[#021818] rounded-3xl overflow-hidden relative min-h-[400px] group">
            <img 
                src="https://images.unsplash.com/photo-1617326021886-53d6be1d7154?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200" 
                alt="Interior" 
                className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />

             <div className="absolute top-0 left-0 p-8 md:p-12 flex flex-col justify-center h-full max-w-md z-10">
                <Star className="w-8 h-8 text-white mb-6" strokeWidth={1.5} />
                <h3 className="text-3xl md:text-4xl text-white leading-tight mb-4">
                    Learn from our customers’ successful projects
                </h3>
                <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                    Reference work from the world's best brands on our platform.
                </p>
             </div>
             
             {/* Phone with Amazon mockup - absolute positioned on right */}
             <div className="absolute -bottom-20 -right-4 w-[250px] md:w-[300px] transform rotate-[-10deg] shadow-2xl rounded-[3rem] overflow-hidden border-[8px] border-black bg-white hidden md:block transition-transform duration-500 group-hover:-translate-y-4">
                 <div className="bg-white h-full w-full flex flex-col">
                     <div className="p-6 flex justify-center border-b">
                        <span className="font-bold text-2xl">amazon</span>
                     </div>
                     <div className="p-4 grid grid-cols-1 gap-4">
                         <div className="bg-gray-100 rounded-xl h-32 w-full"></div>
                         <div className="bg-gray-100 rounded-xl h-32 w-full"></div>
                     </div>
                 </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
