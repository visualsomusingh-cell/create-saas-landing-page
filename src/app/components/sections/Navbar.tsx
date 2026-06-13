import React from 'react';
import { Button } from '../ui/Button';
import { Zap, ChevronDown } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0A0F1A]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#14B8A6] to-[#22D3EE] flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-display font-bold text-white tracking-tight">ShareOn</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#product" className="text-sm text-gray-300 hover:text-white transition-colors flex items-center gap-1">
            Product <ChevronDown className="w-3 h-3 text-gray-500" />
          </a>
          <a href="#solutions" className="text-sm text-gray-300 hover:text-white transition-colors flex items-center gap-1">
            Solutions <ChevronDown className="w-3 h-3 text-gray-500" />
          </a>
          <a href="#resources" className="text-sm text-gray-300 hover:text-white transition-colors">Resources</a>
          <a href="#pricing" className="text-sm text-gray-300 hover:text-white transition-colors">Pricing</a>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex text-gray-300 hover:text-white">Log in</Button>
          <Button size="sm">Get Started</Button>
        </div>
      </div>
    </nav>
  );
}
