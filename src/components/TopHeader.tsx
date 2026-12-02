'use client';

import React, { useEffect, useState } from 'react';
import { Menu, Plus, Sun, Moon } from 'lucide-react';

interface TopHeaderProps {
  title: string;
  onOpenAddModal: () => void;
  onExportData: () => void;
  onImportData: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onOpenMobileMenu?: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  title,
  onOpenAddModal,
  onExportData,
  onImportData,
  onOpenMobileMenu,
}) => {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('atheo_theme_v1');
    if (saved === 'light') {
      document.documentElement.classList.add('light-theme');
      setIsLight(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    if (next) {
      document.documentElement.classList.add('light-theme');
      localStorage.setItem('atheo_theme_v1', 'light');
    } else {
      document.documentElement.classList.remove('light-theme');
      localStorage.setItem('atheo_theme_v1', 'dark');
    }
  };

  return (
    <header className="no-print h-14 border-b border-zinc-800/80 bg-[#09090b]/95 backdrop-blur-sm px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Title & Mobile Toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-sm font-semibold text-zinc-100 tracking-tight">
          {title}
        </h1>
      </div>

      {/* Top Right Action Buttons */}
      <div className="flex items-center gap-2.5">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          title={isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
          className="p-2 rounded-lg border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
        >
          {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
        </button>

        {/* Primary Action Button */}
        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs transition-colors"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Log Application</span>
        </button>
      </div>
    </header>
  );
};
