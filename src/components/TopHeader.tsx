'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X, Plus, Sun, Moon, LogOut } from 'lucide-react';

export type NavTab = 'landing' | 'tracker' | 'jobs' | 'resumes' | 'cover-letter';

interface TopHeaderProps {
  title: string;
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  totalApplications: number;
  onOpenAddModal: () => void;
  onOpenProfileViewModal: () => void;
  onOpenProfileEditModal: () => void;
  onSignOut?: () => void;
  onExportData: () => void;
  onImportData: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onOpenMobileMenu?: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenAddModal,
  onOpenProfileViewModal,
  onOpenProfileEditModal,
  onSignOut,
}) => {
  const [isLight, setIsLight] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('Home');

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

  const navItems: { label: string; onClick: () => void; isActive: boolean }[] = [
    {
      label: 'Job',
      onClick: () => {
        setActiveNav('Job');
        setActiveTab('jobs');
        setMobileMenuOpen(false);
      },
      isActive: activeTab === 'jobs',
    },
    {
      label: 'Tracker',
      onClick: () => {
        setActiveNav('Tracker');
        setActiveTab('tracker');
        setMobileMenuOpen(false);
      },
      isActive: activeNav === 'Tracker' && activeTab === 'tracker',
    },
    {
      label: 'Profile',
      onClick: () => {
        setActiveNav('Profile');
        onOpenProfileViewModal();
        setMobileMenuOpen(false);
      },
      isActive: activeNav === 'Profile',
    },
  ];

  return (
    <div className="no-print no-invert sticky top-0 z-40 w-full px-4 pt-3 pb-2">
      <div className="mx-auto max-w-6xl flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-3">
        {/* Left Pill: Brand Logo */}
        <button
          onClick={() => {
            setActiveNav('');
            setActiveTab('landing');
          }}
          className="justify-self-start h-10 px-4 rounded-full bg-white text-zinc-950 border border-zinc-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex items-center shrink-0 hover:bg-zinc-50 transition-colors"
        >
          <span className="font-extrabold text-sm tracking-tight font-sans">
            atheo
          </span>
        </button>

        {/* Center Pill: Navigation Links */}
        <nav className="hidden md:flex justify-self-center items-center h-10 px-1.5 rounded-full bg-white text-zinc-900 border border-zinc-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.08)] gap-0.5">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={item.onClick}
              className={`h-7 px-3 rounded-full text-xs font-medium transition-colors flex items-center ${
                item.isActive
                  ? 'text-emerald-700 bg-emerald-50 border border-emerald-500/30'
                  : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50 border border-transparent'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Pill: Actions */}
        <div className="hidden md:flex justify-self-end items-center h-10 px-1.5 rounded-full bg-white text-zinc-900 border border-zinc-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.08)] gap-1 shrink-0">
          <button
            onClick={toggleTheme}
            title={isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
            className="h-7 w-7 rounded-full flex items-center justify-center text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 transition-colors"
          >
            {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </button>

          {onSignOut && (
            <button
              onClick={onSignOut}
              className="h-7 px-3 rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-900 font-medium text-xs transition-colors flex items-center gap-1"
            >
              <LogOut className="w-3 h-3" />
              <span>Sign out</span>
            </button>
          )}

          <button
            onClick={onOpenAddModal}
            className="h-7 px-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs transition-colors flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.25]" />
            <span>Log App</span>
          </button>
        </div>

        {/* Mobile Right Pill */}
        <div className="flex md:hidden items-center h-10 px-1.5 rounded-full bg-white text-zinc-900 border border-zinc-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.08)] gap-1">
          <button
            onClick={onOpenAddModal}
            className="h-7 px-3 rounded-full bg-zinc-950 text-white font-medium text-xs flex items-center gap-1"
          >
            <Plus className="w-3 h-3 stroke-[2.5]" />
            <span>Log</span>
          </button>
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="h-7 w-7 rounded-full flex items-center justify-center text-zinc-700 hover:bg-zinc-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mx-auto max-w-6xl mt-2 rounded-2xl bg-white text-zinc-900 border border-zinc-200 shadow-xl p-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={item.onClick}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                item.isActive
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 mt-2 border-t border-zinc-100 flex items-center justify-between px-2">
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-zinc-600 hover:bg-zinc-50"
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <span>{isLight ? 'Dark mode' : 'Light mode'}</span>
            </button>
            {onSignOut && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSignOut();
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-zinc-700 hover:bg-zinc-50"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign out</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
