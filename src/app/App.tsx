import React from 'react';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { Platforms } from './components/sections/Platforms';
import { ProblemSolution } from './components/sections/ProblemSolution';
import { BentoFeatures } from './components/sections/BentoFeatures';
import { Workflow } from './components/sections/Workflow';
import { Quests } from './components/sections/Quests';
import { Pricing } from './components/sections/Pricing';
import { Footer } from './components/sections/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0F1A] text-white selection:bg-[#22D3EE]/30 font-sans">
      <Navbar />
      <main>
        <Hero />
        <Platforms />
        <ProblemSolution />
        <BentoFeatures />
        <Workflow />
        <Quests />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
