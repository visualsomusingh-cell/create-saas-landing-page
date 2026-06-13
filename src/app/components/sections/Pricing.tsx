import React, { useState } from 'react';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section className="py-32 bg-[#0A0F1A] border-t border-white/5 relative" id="pricing">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#14B8A6]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <SectionLabel variant="teal" className="mb-6">Transparent Pricing</SectionLabel>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            Scale your brand, <span className="text-gradient">not your budget.</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg mb-10">
            Choose the perfect plan for your content needs. Start for free, upgrade when you need more power.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${!isAnnual ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-14 h-8 bg-white/10 rounded-full p-1 transition-colors hover:bg-white/20 focus:outline-none"
            >
              <motion.div 
                className="w-6 h-6 bg-gradient-to-r from-[#14B8A6] to-[#22D3EE] rounded-full"
                animate={{ x: isAnnual ? 24 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`text-sm flex items-center gap-2 ${isAnnual ? 'text-white' : 'text-gray-400'}`}>
              Annually <span className="text-[10px] bg-[#14B8A6]/20 text-[#22D3EE] px-2 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Creator Plan */}
          <div className="glass-card rounded-3xl p-8 border border-white/5 flex flex-col">
            <h3 className="text-xl font-bold text-white mb-2">Creator</h3>
            <p className="text-sm text-gray-400 mb-6">Perfect for individuals starting their brand journey.</p>
            <div className="mb-6">
              <span className="text-4xl font-display font-bold text-white">${isAnnual ? '29' : '36'}</span>
              <span className="text-gray-500">/mo</span>
            </div>
            <Button variant="outline" className="w-full mb-8">Get Started</Button>
            
            <div className="space-y-4 mt-auto">
              {[
                "10 AI Video Minutes / mo",
                "30 Social Posts Generation",
                "Basic Voice Cloning",
                "2 Social Platform Integrations",
                "Standard Support"
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-[#14B8A6] shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pro Plan */}
          <div className="glass-card rounded-3xl p-8 border border-[#14B8A6]/40 bg-gradient-to-b from-[#14B8A6]/10 to-transparent relative transform md:-translate-y-4 flex flex-col shadow-[0_0_40px_rgba(20,184,166,0.15)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-gradient-to-r from-[#14B8A6] to-[#22D3EE] text-white text-xs font-bold rounded-full font-mono uppercase tracking-widest shadow-lg">
              Most Popular
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
            <p className="text-sm text-gray-400 mb-6">For serious creators and growing personal brands.</p>
            <div className="mb-6">
              <span className="text-4xl font-display font-bold text-white">${isAnnual ? '79' : '99'}</span>
              <span className="text-gray-500">/mo</span>
            </div>
            <Button className="w-full mb-8">Start 14-Day Free Trial</Button>
            
            <div className="space-y-4 mt-auto">
              {[
                "60 AI Video Minutes / mo",
                "Unlimited Social Posts",
                "Advanced Voice & Style Cloning",
                "All Social Platform Integrations",
                "Priority Support & Analytics"
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-white">
                  <CheckCircle2 className="w-5 h-5 text-[#22D3EE] shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Enterprise Plan */}
          <div className="glass-card rounded-3xl p-8 border border-white/5 flex flex-col">
            <h3 className="text-xl font-bold text-white mb-2">Agency</h3>
            <p className="text-sm text-gray-400 mb-6">For teams managing multiple brands and clients.</p>
            <div className="mb-6">
              <span className="text-4xl font-display font-bold text-white">Custom</span>
            </div>
            <Button variant="outline" className="w-full mb-8">Contact Sales</Button>
            
            <div className="space-y-4 mt-auto">
              {[
                "Unlimited AI Video Minutes",
                "Custom Avatar Generation",
                "Multiple Workspaces",
                "API Access",
                "Dedicated Success Manager"
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-gray-500 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
