import React from 'react';
import { SectionLabel } from '../ui/SectionLabel';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { FileText, Video, Calendar, Sparkles, ArrowRight } from 'lucide-react';

export function BentoFeatures() {
  return (
    <section className="py-32 bg-[#0A0F1A]" id="features">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <SectionLabel variant="teal" className="mb-6">Platform Capabilities</SectionLabel>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white max-w-2xl">
            Everything you need to scale your <span className="text-gradient">personal brand.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Main Feature - Spans 2 columns */}
          <div className="md:col-span-2 glass-card rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-center group cursor-pointer hover:border-[#14B8A6]/30 transition-colors">
            <div className="flex-1 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#14B8A6]/10 flex items-center justify-center mb-6">
                <Video className="w-6 h-6 text-[#22D3EE]" />
              </div>
              <h3 className="text-2xl font-bold text-white">AI Video Generation</h3>
              <p className="text-gray-400">
                Transform any text, blog post, or document into a professional video featuring AI avatars. 
                Perfect for YouTube Shorts, Reels, and TikTok without ever stepping in front of a camera.
              </p>
              <div className="pt-4 flex items-center gap-2 text-[#22D3EE] font-medium group-hover:gap-3 transition-all">
                See it in action <ArrowRight className="w-4 h-4" />
              </div>
            </div>
            <div className="flex-1 w-full relative rounded-2xl overflow-hidden aspect-video border border-white/10">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1580894732444-8ecded7900cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHByZXNlbnRpbmd8ZW58MXx8fHwxNzgxMzcwMDc1fDA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="AI Video Editor" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </div>

          {/* Secondary Feature - 1 column */}
          <div className="glass-card rounded-3xl p-8 group cursor-pointer hover:border-[#F43F5E]/30 transition-colors flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-[#F43F5E]/10 flex items-center justify-center mb-6">
              <FileText className="w-6 h-6 text-[#F97316]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Doc to Social Matrix</h3>
            <p className="text-gray-400 mb-6 flex-1">
              Upload a single PDF or Notion doc, and our AI will extract 20+ viral-ready posts formatted for LinkedIn, Twitter, and Instagram.
            </p>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 font-mono text-sm text-gray-300">
              <span className="text-[#22D3EE]">{'<'}</span> Uploading strategy.pdf... <br/>
              <span className="text-[#F97316]">✓</span> Generated 5 Twitter threads <br/>
              <span className="text-[#F97316]">✓</span> Generated 3 LinkedIn posts
            </div>
          </div>

          {/* Third Feature - 1 column */}
          <div className="glass-card rounded-3xl p-8 group cursor-pointer hover:border-white/30 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Smart Autopilot</h3>
            <p className="text-gray-400">
              Set your frequency and let ShareOn automatically schedule and publish at optimal times for maximum algorithmic reach.
            </p>
          </div>

          {/* Fourth Feature - 2 columns */}
          <div className="md:col-span-2 glass-card rounded-3xl p-8 bg-gradient-to-br from-[#111827] to-[#14B8A6]/10 group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#14B8A6]/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-[#14B8A6]/20 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-[#22D3EE]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Voice & Tone Cloning</h3>
              <p className="text-gray-400 max-w-lg mb-8">
                Train the AI on your past content. It learns your unique vocabulary, sentence structure, and humor to generate content that sounds exactly like you.
              </p>
              
              <div className="flex gap-4">
                <div className="px-4 py-2 rounded-lg bg-[#0A0F1A] border border-[#14B8A6]/30 text-sm text-white">
                  "Formal & Educational"
                </div>
                <div className="px-4 py-2 rounded-lg bg-[#0A0F1A] border border-[#F43F5E]/30 text-sm text-white">
                  "Witty & Controversial"
                </div>
                <div className="px-4 py-2 rounded-lg bg-[#14B8A6]/20 border border-[#14B8A6] text-sm text-[#22D3EE] font-medium">
                  "My Custom Voice" ✓
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
