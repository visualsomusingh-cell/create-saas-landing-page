import React from 'react';
import { Zap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#05080f] py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#14B8A6] to-[#22D3EE] flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-display font-bold text-white tracking-tight">ShareOn</span>
            </div>
            <p className="text-gray-400 text-sm">
              The AI Personal Branding Platform. <br/>
              Turn knowledge into viral content.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Product</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Rewards</a></li>
              <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Resources</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-[#22D3EE] transition-colors">API Docs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#22D3EE] transition-colors">About</a></li>
              <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Privacy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} ShareOn Inc. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm text-gray-500 font-mono">
            <span>Status: All systems operational</span>
            <div className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
          </div>
        </div>
      </div>
    </footer>
  );
}
