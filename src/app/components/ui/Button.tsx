import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-full font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0A0F1A] disabled:opacity-50 disabled:pointer-events-none',
        {
          'bg-gradient-to-r from-[#14B8A6] to-[#22D3EE] text-white hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] border border-transparent': variant === 'primary',
          'bg-white/10 text-white hover:bg-white/20 border border-white/5': variant === 'secondary',
          'bg-transparent border border-white/20 text-white hover:bg-white/5': variant === 'outline',
          'bg-transparent text-gray-300 hover:text-white hover:bg-white/5': variant === 'ghost',
          'px-4 py-2 text-sm': size === 'sm',
          'px-6 py-3 text-base': size === 'md',
          'px-8 py-4 text-lg': size === 'lg',
        },
        className
      )}
      {...props}
    />
  );
}
