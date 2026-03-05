import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FlexSection } from './components/FlexSection';
import { Logos } from './components/Logos';
import { FeatureSection } from './components/FeatureSection';

import { CreativeWorkSection } from './components/CreativeWorkSection';
import { TechEnabledSection } from './components/TechEnabledSection';
import { WorldClassTalentSection } from './components/WorldClassTalentSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-[#021818]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600&display=swap');
        
        :root {
          --font-serif: 'DM Serif Display', serif;
          --font-sans: 'Inter', sans-serif;
        }
        
        .font-serif {
          font-family: var(--font-serif);
        }
        
        .font-sans {
          font-family: var(--font-sans);
        }
      `}</style>
      <Header />
      <Hero />
      <div className="bg-[#f9f9f7]">
        <Logos />
        <FeatureSection />
      </div>
      <FlexSection />
      <CreativeWorkSection />
      <TechEnabledSection />
      <WorldClassTalentSection />
      
      <Footer />
    </div>
  );
}
