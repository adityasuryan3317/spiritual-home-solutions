'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Cream Luxe Theme' : 'Switch to Obsidian Dark Theme'}
      title={isDark ? 'Switch to Cream Luxe Theme' : 'Switch to Obsidian Dark Theme'}
      className={`relative p-2 sm:p-2.5 rounded-full transition-all duration-300 flex items-center justify-center cursor-pointer group shadow-sm ${
        isDark
          ? 'bg-[#111622] hover:bg-[#1A2234] text-[#D4AF37] border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]'
          : 'bg-[#FAF3E0] hover:bg-[#F5E5C9] text-[#664343] border border-[#795757]/40 hover:border-[#664343] hover:shadow-[0_0_15px_rgba(121,87,87,0.3)]'
      } ${className}`}
    >
      <div className="relative w-4 h-4 sm:w-4.5 sm:h-4.5 flex items-center justify-center">
        {isDark ? (
          <Moon className="w-4 h-4 text-[#D4AF37] transition-all duration-500 transform group-hover:scale-110 group-hover:-rotate-12" />
        ) : (
          <Sun className="w-4 h-4 text-[#664343] transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-45" />
        )}
      </div>
    </button>
  );
};
