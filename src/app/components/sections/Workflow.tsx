import React from 'react';
import { SectionLabel } from '../ui/SectionLabel';

const steps = [
  {
    num: "01",
    title: "Input Source Material",
    desc: "Paste a URL, upload a PDF, or drop in your rough notes. ShareOn ingests the raw knowledge."
  },
  {
    num: "02",
    title: "AI Processing",
    desc: "Our engine breaks down the core concepts, applying your unique brand voice and formatting rules."
  },
  {
    num: "03",
    title: "Review & Refine",
    desc: "Approve or tweak the generated text posts, carousels, and video scripts in our intuitive editor."
  },
  {
    num: "04",
    title: "Publish Everywhere",
    desc: "Hit approve and watch as your content flows seamlessly to all your connected social platforms."
  }
];

export function Workflow() {
  return (
    <section className="py-32 bg-[#0A0F1A]" id="workflow">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <SectionLabel variant="coral" className="mb-6">How It Works</SectionLabel>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white">
            From idea to <span className="text-gradient-warm">viral scale.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative glass-card rounded-3xl p-8 overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
              {/* Large faded number */}
              <div className="absolute -top-10 -right-6 text-[120px] font-display font-bold text-white/[0.03] select-none group-hover:text-white/[0.06] transition-colors duration-300">
                {step.num}
              </div>
              
              <div className="relative z-10 pt-12">
                <div className="text-sm font-mono text-[#F97316] mb-4">Step {step.num}</div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
