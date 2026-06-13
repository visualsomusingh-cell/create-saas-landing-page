import React from 'react';
import { Linkedin, Twitter, Youtube, Instagram, Facebook } from 'lucide-react';

const platforms = [
  { name: 'LinkedIn', icon: Linkedin, color: 'hover:text-[#0A66C2] hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/10' },
  { name: 'Twitter / X', icon: Twitter, color: 'hover:text-white hover:border-white/50 hover:bg-white/10' },
  { name: 'YouTube', icon: Youtube, color: 'hover:text-[#FF0000] hover:border-[#FF0000]/50 hover:bg-[#FF0000]/10' },
  { name: 'Instagram', icon: Instagram, color: 'hover:text-[#E1306C] hover:border-[#E1306C]/50 hover:bg-[#E1306C]/10' },
  { name: 'Facebook', icon: Facebook, color: 'hover:text-[#1877F2] hover:border-[#1877F2]/50 hover:bg-[#1877F2]/10' },
];

export function Platforms() {
  return (
    <section className="py-12 border-y border-white/5 bg-[#0A0F1A]/50 relative z-20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm font-mono text-gray-500 mb-8 uppercase tracking-widest">
          Publish Everywhere Instantly
        </p>
        
        <div className="flex flex-wrap justify-center gap-4">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            return (
              <div 
                key={platform.name}
                className={`flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 cursor-default ${platform.color}`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{platform.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
