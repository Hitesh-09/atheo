'use client';

import React from 'react';
import {
  LayoutGrid,
  Sparkles,
  Bookmark,
  User,
  Settings,
  Link2,
  Globe,
  Lock,
  Mail,
  Calendar,
  FileText,
  Code2,
} from 'lucide-react';
import { UserProfile } from '@/types';

interface SidebarProps {
  activeTab: 'tracker' | 'activity' | 'resumes' | 'cover-letter';
  setActiveTab: (tab: 'tracker' | 'activity' | 'resumes' | 'cover-letter') => void;
  onOpenProfileViewModal: () => void;
  onOpenProfileEditModal: () => void;
  onSignOut?: () => void;
  totalApplications: number;
  userProfile: UserProfile;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenProfileViewModal,
  onOpenProfileEditModal,
  onSignOut,
  totalApplications,
  userProfile,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const handleNavClick = (tab: 'tracker' | 'activity' | 'resumes' | 'cover-letter') => {
    setActiveTab(tab);
    onCloseMobile?.();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs md:hidden"
        />
      )}

      <aside
        className={`no-print w-64 md:w-60 shrink-0 bg-[#0c0c0f] border-r border-zinc-800/80 flex flex-col justify-between fixed md:sticky top-0 left-0 z-50 h-screen overflow-y-auto text-xs select-none transition-transform duration-200 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
      {/* Top Branding */}
      <div>
        <div className="h-16 px-5 flex items-center gap-2 border-b border-[#202229]">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-xl tracking-tight text-white font-sans">
              atheo
            </span>
            <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
              BETA
            </span>
          </div>
        </div>

        {/* Navigation Section 1: APPLY & TRACK */}
        <div className="px-3 py-4">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-[#6c707e]">
            Apply & Track
          </div>
          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab('tracker')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all ${
                activeTab === 'tracker'
                  ? 'bg-[#1b1d24] text-white border border-[#262832]'
                  : 'text-[#8a8d98] hover:text-white hover:bg-[#16171d]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <LayoutGrid
                  className={`w-4 h-4 ${
                    activeTab === 'tracker' ? 'text-zinc-100' : 'text-[#8a8d98]'
                  }`}
                />
                <span>Job Tracker</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-950">
                {totalApplications}
              </span>
            </button>

            {/* Weekly Activity */}
            <button
              onClick={() => handleNavClick('activity')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all ${
                activeTab === 'activity'
                  ? 'bg-[#1b1d24] text-white border border-[#262832]'
                  : 'text-[#8a8d98] hover:text-white hover:bg-[#16171d]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Calendar
                  className={`w-4 h-4 ${
                    activeTab === 'activity' ? 'text-zinc-100' : 'text-[#8a8d98]'
                  }`}
                />
                <span>Weekly Activity</span>
              </div>
            </button>

            {/* Resume & CV Vault */}
            <button
              onClick={() => handleNavClick('resumes')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all ${
                activeTab === 'resumes'
                  ? 'bg-[#1b1d24] text-white border border-[#262832]'
                  : 'text-[#8a8d98] hover:text-white hover:bg-[#16171d]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <FileText
                  className={`w-4 h-4 ${
                    activeTab === 'resumes' ? 'text-zinc-100' : 'text-[#8a8d98]'
                  }`}
                />
                <span>Resume & CV</span>
              </div>
            </button>

            {/* Cover Letter Studio */}
            <button
              onClick={() => handleNavClick('cover-letter')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all ${
                activeTab === 'cover-letter'
                  ? 'bg-[#1b1d24] text-white border border-[#262832]'
                  : 'text-[#8a8d98] hover:text-white hover:bg-[#16171d]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sparkles
                  className={`w-4 h-4 ${
                    activeTab === 'cover-letter'
                      ? 'text-zinc-100'
                      : 'text-[#8a8d98]'
                  }`}
                />
                <span>Cover Letter Studio</span>
              </div>
            </button>

          </nav>
        </div>

        {/* Navigation Section 2: GENERAL */}
        <div className="px-3 py-2">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-[#6c707e]">
            General
          </div>
          <nav className="space-y-1">
            {/* Clicking Profile shows profile details in view-only mode */}
            <button
              onClick={onOpenProfileViewModal}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-medium text-[#8a8d98] hover:text-white hover:bg-[#16171d] transition-all"
            >
              <User className="w-4 h-4 text-[#8a8d98]" />
              <span>Profile</span>
            </button>

            <button
              onClick={onOpenProfileViewModal}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-medium text-[#8a8d98] hover:text-white hover:bg-[#16171d] transition-all"
            >
              <Settings className="w-4 h-4 text-[#8a8d98]" />
              <span>Settings</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Bottom User Card: Clicking here opens the Edit Profile mode */}
      <div className="p-3 border-t border-[#202229] space-y-3">
        <div
          onClick={onOpenProfileEditModal}
          title="Click to edit your profile details"
          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#17181f] cursor-pointer transition-colors group"
        >
          <div className="w-8 h-8 rounded-full bg-[#1e2029] border border-[#2a2d38] group-hover:border-zinc-500 flex items-center justify-center font-bold text-xs text-zinc-100">
            {userProfile.fullName
              ? userProfile.fullName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
              : 'HK'}
          </div>
          <div className="flex-1 truncate">
            <div className="font-semibold text-white text-xs truncate group-hover:text-zinc-100 transition-colors">
              {userProfile.fullName || 'Hitesh Kumar'}
            </div>
            <div className="text-[10px] text-[#6c707e] truncate">
              {userProfile.titleSuffix || 'Software Engineer'} • Edit
            </div>
          </div>
        </div>

        {onSignOut && (
          <button
            onClick={onSignOut}
            className="w-full py-1.5 px-3 rounded-lg text-[11px] font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-zinc-800/80 transition-colors"
          >
            Sign Out
          </button>
        )}
      </div>
    </aside>
    </>
  );
};
