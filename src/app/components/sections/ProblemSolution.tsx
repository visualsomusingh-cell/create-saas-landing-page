import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';

export function ProblemSolution() {
  return (
    <section className="py-32 bg-[#0A0F1A] relative" id="problem">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionLabel variant="coral" className="mb-6">The Old Way vs ShareOn</SectionLabel>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            Stop wasting hours on <span className="text-gradient-warm">manual creation.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Problem Card */}
          <div className="glass-card rounded-2xl p-8 border-red-500/20 bg-red-950/10">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/5">
              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                <XCircle className="w-5 h-5 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-white">The Old Way</h3>
            </div>
            
            <ul className="space-y-6">
              {[
                "Hours spent writing scripts and posts from scratch.",
                "Hiring expensive video editors and copywriters.",
                "Juggling multiple tools for different platforms.",
                "Inconsistent posting schedules leading to low reach."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-400">
                  <span className="text-red-500/50 mt-1">✕</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solution Card */}
          <div className="glass-card rounded-2xl p-8 border-[#14B8A6]/20 bg-[#14B8A6]/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#14B8A6]/10 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/5 relative z-10">
              <div className="w-10 h-10 rounded-full bg-[#14B8A6]/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-[#22D3EE]" />
              </div>
              <h3 className="text-xl font-bold text-white">With ShareOn</h3>
            </div>
            
            <ul className="space-y-6 relative z-10">
              {[
                "AI turns one document into weeks of multi-format content.",
                "Instant, high-quality AI video generation from text.",
                "One unified dashboard for all your brand assets.",
                "Automated scheduling optimized for peak engagement."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-200">
                  <span className="text-[#22D3EE] mt-1">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
