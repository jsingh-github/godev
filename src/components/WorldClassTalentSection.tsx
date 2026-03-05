import React from 'react';
import { Button } from './ui/button';

export function WorldClassTalentSection() {
  return (
    <section className="flex flex-col lg:flex-row w-full">
      {/* Left Content */}
      <div className="w-full lg:w-1/2 bg-[#e9f1e4] p-10 md:p-16 lg:p-24 flex flex-col justify-center">
        <div className="max-w-xl">
            {/* Top Label with Divider */}
            <div className="mb-10">
                <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-gray-500 uppercase block mb-4">
                    Work with the best
                </span>
                <div className="h-px w-full bg-[#021818]/10"></div>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-6xl text-[#021818] mb-8 leading-[1.1]">
                <span className="font-serif italic font-normal block mb-2 md:mb-0 md:inline">World-class talent</span>{' '}
                <span className="font-sans font-normal">with no <br className="hidden md:block" /> borders</span>
            </h2>

            {/* Main Paragraph */}
            <p className="text-lg md:text-xl text-[#021818]/80 mb-8 leading-relaxed">
                Work with top global creative talent – elite designers, project managers, animators, copywriters, AI technologists and more, recruited from the best brands and agencies.
            </p>

            {/* Secondary Text */}
            <p className="text-sm text-[#021818]/60 mb-10 leading-relaxed max-w-md">
                Plus, a dedicated project manager to ensure your briefs stay on track from start to finish.
            </p>

            {/* Button */}
            <Button className="bg-[#021818] text-white hover:bg-black rounded-full px-8 py-6 text-base font-medium transition-transform hover:scale-105">
                Book a demo
            </Button>
        </div>
      </div>

      {/* Right Image */}
      <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-[auto]">
        <img 
            src="https://images.unsplash.com/photo-1648737966837-66cc4a189b05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200" 
            alt="World class talent working remotely" 
            className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
