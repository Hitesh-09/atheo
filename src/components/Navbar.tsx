'use client';

import React from 'react';
import {
  Briefcase,
  FileText,
  Bookmark,
  User,
  Plus,
  Layers,
  Sparkles,
  Download,
  Upload,
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'tracker' | 'cover-letter' | 'vault';
  setActiveTab: (tab: 'tracker' | 'cover-letter' | 'vault') => void;
  onOpenAddModal: () => void;
  onOpenProfileModal: () => void;
  totalApplications: number;
  onExportData: () => void;
  onImportData: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenAddModal,
  onOpenProfileModal,
  totalApplications,
  onExportData,
  onImportData,
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#1e293d] bg-[#090d16]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white">
                  Atheo
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                  Career OS
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Job Tracker & AI Cover Letter Studio
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1 sm:gap-2 bg-[#101726] p-1 rounded-xl border border-[#1f2b42]">
            <button
              onClick={() => setActiveTab('tracker')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'tracker'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#162136]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Applications</span>
              <span className="ml-1 text-[10px] px-1.5 py-0.2 rounded-full bg-black/30 font-semibold">
                {totalApplications}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('cover-letter')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'cover-letter'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#162136]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Cover Letter Studio</span>
            </button>

            <button
              onClick={() => setActiveTab('vault')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'vault'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#162136]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Job Link Vault</span>
            </button>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Backup / Export Menu */}
            <div className="hidden md:flex items-center gap-1">
              <button
                onClick={onExportData}
                title="Backup all applications to JSON"
                className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-[#141d30] border border-transparent hover:border-[#24334f] transition-all"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                title="Import applications JSON"
                className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-[#141d30] border border-transparent hover:border-[#24334f] transition-all"
              >
                <Upload className="w-4 h-4" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={onImportData}
                className="hidden"
              />
            </div>

            {/* Profile Settings */}
            <button
              onClick={onOpenProfileModal}
              title="Profile & Template Settings"
              className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-[#141d30] border border-[#1f2b42] transition-all"
            >
              <User className="w-4 h-4" />
            </button>

            {/* Log Application Button */}
            <button
              onClick={onOpenAddModal}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold text-xs shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>+ Log Application</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
