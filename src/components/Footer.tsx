import React from 'react';
import { Button } from './ui/button';
import { Instagram, Facebook, Linkedin, Youtube, Music2 } from 'lucide-react'; // Music2 as proxy for TikTok if needed, or simple SVG. 
import footerBg from 'figma:asset/f15efc57cc0b38085154b3b64237955ebb59de9e.png';

// Custom Icons
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} height="1em" width="1em">
     <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const GlassdoorIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} height="1em" width="1em">
        <path d="M6 14h3v3H6v-3m5-8h3v11h-3V6m5-3h3v14h-3V3" /> 
        {/* Simple proxy for glassdoor or similar branding */}
    </svg>
);

export function Footer() {
  return (
    <footer className="relative w-full text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={footerBg}
          alt="Mist on lake" 
          className="w-full h-full object-cover object-center"
        />
        {/* Dark Overlay - Adjusted for visibility */}
        <div className="absolute inset-0 bg-[#021818]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#021818] via-[#021818]/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-12">
        
        {/* CTA Section */}
        <div className="flex flex-col items-center text-center mb-24 md:mb-32">
          <h2 className="text-5xl md:text-7xl lg:text-8xl leading-tight mb-10 font-medium tracking-tight">
            Your <span className="font-serif italic font-light">creative team's</span> <br className="hidden md:block" />
            creative team™
          </h2>
          <Button className="bg-[#ccff00] text-[#021818] hover:bg-[#b3e600] rounded-full px-8 py-6 text-lg font-semibold transition-transform hover:scale-105">
            Book a demo
          </Button>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-white/20 pt-16 mb-24">
          
          {/* Services Section - Spans larger width */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
              {/* Creative Design */}
              <div className="flex flex-col gap-3">
                <a href="#" className="font-medium text-white hover:text-[#ccff00] transition-colors flex items-center gap-1 mb-2">
                  Creative design services <span className="text-xs">↗</span>
                </a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Ad creative</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Social media creative</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Presentation design</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Illustration design</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Branding services</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">eBooks & report design</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Concept creation</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Print design</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Packaging & merchandise design</a>
              </div>

              {/* Specialized Production */}
              <div className="flex flex-col gap-3">
                <a href="#" className="font-medium text-white hover:text-[#ccff00] transition-colors flex items-center gap-1 mb-2">
                  Specialized production services <span className="text-xs">↗</span>
                </a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Video production</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Motion design</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Immersive design</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Email creation</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Web design</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Design Systems</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Product Design</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Copywriting</a>
              </div>

              {/* AI & Marketing Services (Stacked) */}
              <div className="flex flex-col gap-12">
                {/* AI Services */}
                <div className="flex flex-col gap-3">
                    <a href="#" className="font-medium text-white hover:text-[#ccff00] transition-colors flex items-center gap-1 mb-2">
                    AI services <span className="text-xs">↗</span>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">AI-powered creative</a>
                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">AI consulting</a>
                </div>
                {/* Marketing Services */}
                <div className="flex flex-col gap-3">
                    <a href="#" className="font-medium text-white hover:text-[#ccff00] transition-colors flex items-center gap-1 mb-2">
                    Marketing services <span className="text-xs">↗</span>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Marketing strategy</a>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Section */}
          <div className="lg:col-span-5 flex flex-col gap-8 lg:pl-12">
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
               {/* Main */}
               <div className="flex flex-col gap-3">
                 <span className="font-medium text-white mb-2">Main</span>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Our work</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Our people</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">About us</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Pricing</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Trust center</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Careers</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Gravityᴼ vs. Alternatives</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Forrester TEI Report</a>
               </div>

               {/* Learn */}
               <div className="flex flex-col gap-3">
                 <span className="font-medium text-white mb-2">Learn</span>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Blog</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Events & Summits</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Guides</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Reports</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Customer Stories</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Video Library</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Playbooks</a>
                 <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">What's new</a>
               </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-xs text-gray-500 border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
                <span className="text-white text-2xl font-bold tracking-tighter">Gravityᴼ</span>
                <span>© 2025 Gravityᴼ is a registered brand of GRAVITYONE GROUP PTY LTD.</span>
            </div>

            <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors text-gray-400 underline decoration-gray-600 hover:decoration-white">Privacy policy</a>
                <a href="#" className="hover:text-white transition-colors text-gray-400 underline decoration-gray-600 hover:decoration-white">Terms of use</a>
                <a href="#" className="hover:text-white transition-colors text-gray-400 underline decoration-gray-600 hover:decoration-white">Status page</a>
                <a href="#" className="hover:text-white transition-colors text-gray-400 underline decoration-gray-600 hover:decoration-white">DMCA</a>
            </div>

            <div className="flex gap-4 items-center">
                <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Youtube className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <TikTokIcon className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-[#ccff00] text-black border border-[#ccff00] flex items-center justify-center hover:bg-white hover:border-white transition-all">
                    <GlassdoorIcon className="w-4 h-4" />
                </a>
            </div>
        </div>
      </div>
    </footer>
  );
}
