'use client';

import React from 'react';
import { Menu, Plus, Upload, Download, Sparkles } from 'lucide-react';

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
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  return (
    <header className="no-print h-16 border-b border-[#202229] bg-[#0c0d11] px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Title & Mobile Toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden p-1.5 rounded-lg text-[#8a8d98] hover:text-white hover:bg-[#16171c]"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-base font-bold text-white tracking-tight">
          {title}
        </h1>
      </div>

      {/* Top Right Action Buttons */}
      <div className="flex items-center gap-3">
        {/* Import JSON button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#262832] bg-[#14151b] hover:bg-[#1a1c24] text-[#a0a3b1] hover:text-white text-xs font-medium transition-all"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Import</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={onImportData}
          className="hidden"
        />

        {/* Export Backup button */}
        <button
          onClick={onExportData}
          title="Backup JSON"
          className="p-2 rounded-xl border border-[#262832] bg-[#14151b] hover:bg-[#1a1c24] text-[#8a8d98] hover:text-white transition-all hidden sm:flex"
        >
          <Download className="w-3.5 h-3.5" />
        </button>

        {/* Primary Golden Yellow Action Button */}
        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#e5a83b] hover:bg-[#d69a30] text-[#111216] font-bold text-xs shadow-md shadow-[#e5a83b]/10 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>+ Log Application</span>
        </button>
      </div>
    </header>
  );
};
