import React from 'react';
import { motion } from 'motion/react';
import { cn } from './Button';

interface GradientOrbProps {
  color?: 'teal' | 'coral' | 'mixed';
  size?: number;
  className?: string;
}

export function GradientOrb({ color = 'teal', size = 400, className }: GradientOrbProps) {
  return (
    <motion.div
      animate={{ 
        scale: [1, 1.05, 1],
        opacity: [0.15, 0.25, 0.15],
      }}
      transition={{ 
        duration: 8, 
        repeat: Infinity,
        ease: "easeInOut" 
      }}
      className={cn(
        "absolute rounded-full blur-[100px] pointer-events-none",
        {
          "bg-gradient-to-r from-[#14B8A6] to-[#22D3EE]": color === 'teal',
          "bg-gradient-to-r from-[#F43F5E] to-[#F97316]": color === 'coral',
          "bg-gradient-to-r from-[#14B8A6] to-[#F43F5E]": color === 'mixed',
        },
        className
      )}
      style={{ width: size, height: size }}
    />
  );
}
