import React from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/Button';
import { SectionLabel } from '../ui/SectionLabel';
import { GradientOrb } from '../ui/GradientOrb';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Play, TrendingUp, Users, Eye, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-[#0A0F1A] flex items-center">
      {/* Background elements */}
      <div className="absolute inset-0 bg-dot-pattern" />
      <GradientOrb color="teal" size={600} className="-top-40 -left-40" />
      <GradientOrb color="coral" size={500} className="bottom-0 right-0 opacity-20" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column */}
          <div className="flex flex-col items-start gap-8">
            <SectionLabel variant="teal">The AI Branding OS</SectionLabel>
            
            <h1 className="text-5xl lg:text-7xl font-display font-bold text-white leading-[1.1] tracking-tight">
              Turn your expertise into <br />
              <span className="text-gradient">Viral Content.</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-400 font-sans max-w-lg leading-relaxed">
              Transform documents, ideas, and knowledge into AI-generated videos, 
              social media posts, and automated content calendars in minutes.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="gap-2">
                <Sparkles className="w-5 h-5" />
                Start Creating Free
              </Button>
              <Button variant="secondary" size="lg" className="gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </Button>
            </div>
            
            {/* Metrics integrated at bottom of left column */}
            <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-12 w-full">
              <div>
                <p className="text-3xl font-display font-bold text-white">10x</p>
                <p className="text-sm text-gray-500 font-mono mt-1">Faster Output</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-white">50k+</p>
                <p className="text-sm text-gray-500 font-mono mt-1">Active Creators</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-white">1M+</p>
                <p className="text-sm text-gray-500 font-mono mt-1">Posts Generated</p>
              </div>
            </div>
          </div>
          
          {/* Right Column: Floating Dashboard */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
            <motion.div 
              className="w-full max-w-lg glass-card rounded-2xl p-6 relative z-10"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#22D3EE] p-0.5">
                    <ImageWithFallback src="https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNtaWxpbmclMjBoZWFkc2hvdHxlbnwxfHx8fDE3ODEzNzAwNzV8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Avatar" className="w-full h-full rounded-full object-cover border-2 border-[#111827]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Sarah's Workspace</p>
                    <p className="text-xs text-gray-400">Pro Plan</p>
                  </div>
                </div>
                <div className="px-3 py-1 bg-[#14B8A6]/20 text-[#22D3EE] text-xs font-mono rounded-full border border-[#14B8A6]/30">
                  AI Active
                </div>
              </div>

              {/* Main Content Area */}
              <div className="space-y-4">
                <div className="h-40 rounded-xl overflow-hidden relative group">
                  <ImageWithFallback src="https://images.unsplash.com/photo-1580894732444-8ecded7900cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHByZXNlbnRpbmd8ZW58MXx8fHwxNzgxMzcwMDc1fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="AI Video" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
                      <Play className="w-5 h-5 text-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/60 rounded text-xs text-white backdrop-blur-md">
                    Generated Video.mp4
                  </div>
                </div>

                {/* 3 Column Metric Cards in Preview */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 rounded-lg p-3 border border-white/5">
                    <TrendingUp className="w-4 h-4 text-[#22D3EE] mb-2" />
                    <p className="text-xs text-gray-400">Engagement</p>
                    <p className="text-lg font-bold text-white">+124%</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/5">
                    <Users className="w-4 h-4 text-[#F97316] mb-2" />
                    <p className="text-xs text-gray-400">Followers</p>
                    <p className="text-lg font-bold text-white">+8.2k</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/5">
                    <Eye className="w-4 h-4 text-[#F43F5E] mb-2" />
                    <p className="text-xs text-gray-400">Impressions</p>
                    <p className="text-lg font-bold text-white">1.2M</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Decorative elements behind dashboard */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full border-dashed animate-spin-slow opacity-20 pointer-events-none" style={{ animationDuration: '30s' }} />
          </div>
          
        </div>
      </div>
    </section>
  );
}
