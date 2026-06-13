import React from 'react';
import { motion } from 'motion/react';
import { cn } from './Button';

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'teal' | 'coral';
}

export function SectionLabel({ children, className, variant = 'teal' }: SectionLabelProps) {
  return (
    <div className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-full border bg-opacity-20 backdrop-blur-sm", 
      variant === 'teal' ? "border-[#14B8A6]/30 bg-[#14B8A6]/10 text-[#22D3EE]" : "border-[#F43F5E]/30 bg-[#F43F5E]/10 text-[#F97316]",
      className
    )}>
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className={cn("w-2 h-2 rounded-full", variant === 'teal' ? "bg-[#22D3EE]" : "bg-[#F97316]")}
      />
      <span className="text-xs font-bold tracking-wider uppercase font-mono">{children}</span>
    </div>
  );
}
