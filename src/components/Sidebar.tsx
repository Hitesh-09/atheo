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
  activeTab: 'tracker' | 'activity' | 'resumes' | 'cover-letter' | 'vault';
  setActiveTab: (tab: 'tracker' | 'activity' | 'resumes' | 'cover-letter' | 'vault') => void;
  onOpenProfileViewModal: () => void;
  onOpenProfileEditModal: () => void;
  totalApplications: number;
  userProfile: UserProfile;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenProfileViewModal,
  onOpenProfileEditModal,
  totalApplications,
  userProfile,
}) => {
  return (
    <aside className="no-print w-60 shrink-0 bg-[#111216] border-r border-[#202229] flex flex-col justify-between min-h-screen text-xs select-none">
      {/* Top Branding */}
      <div>
        <div className="h-16 px-5 flex items-center gap-2 border-b border-[#202229]">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-xl tracking-tight text-white font-sans">
              atheo
            </span>
            <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#e5a83b]/20 text-[#e5a83b] border border-[#e5a83b]/30">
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
                    activeTab === 'tracker' ? 'text-[#e5a83b]' : 'text-[#8a8d98]'
                  }`}
                />
                <span>Job Tracker</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#e5a83b] text-[#111216]">
                {totalApplications}
              </span>
            </button>

            {/* Weekly Activity */}
            <button
              onClick={() => setActiveTab('activity')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all ${
                activeTab === 'activity'
                  ? 'bg-[#1b1d24] text-white border border-[#262832]'
                  : 'text-[#8a8d98] hover:text-white hover:bg-[#16171d]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Calendar
                  className={`w-4 h-4 ${
                    activeTab === 'activity' ? 'text-[#e5a83b]' : 'text-[#8a8d98]'
                  }`}
                />
                <span>Weekly Activity</span>
              </div>
            </button>

            {/* Resume & CV Vault */}
            <button
              onClick={() => setActiveTab('resumes')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all ${
                activeTab === 'resumes'
                  ? 'bg-[#1b1d24] text-white border border-[#262832]'
                  : 'text-[#8a8d98] hover:text-white hover:bg-[#16171d]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <FileText
                  className={`w-4 h-4 ${
                    activeTab === 'resumes' ? 'text-[#e5a83b]' : 'text-[#8a8d98]'
                  }`}
                />
                <span>Resume & CV</span>
              </div>
            </button>

            {/* Cover Letter Studio */}
            <button
              onClick={() => setActiveTab('cover-letter')}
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
                      ? 'text-[#e5a83b]'
                      : 'text-[#8a8d98]'
                  }`}
                />
                <span>Cover Letter Studio</span>
              </div>
            </button>

            {/* Job Link Vault */}
            <button
              onClick={() => setActiveTab('vault')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all ${
                activeTab === 'vault'
                  ? 'bg-[#1b1d24] text-white border border-[#262832]'
                  : 'text-[#8a8d98] hover:text-white hover:bg-[#16171d]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Bookmark
                  className={`w-4 h-4 ${
                    activeTab === 'vault' ? 'text-[#e5a83b]' : 'text-[#8a8d98]'
                  }`}
                />
                <span>Job Link Vault</span>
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
          <div className="w-8 h-8 rounded-full bg-[#1e2029] border border-[#2a2d38] group-hover:border-[#e5a83b] flex items-center justify-center font-bold text-xs text-[#e5a83b]">
            {userProfile.fullName
              ? userProfile.fullName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
              : 'HK'}
          </div>
          <div className="flex-1 truncate">
            <div className="font-semibold text-white text-xs truncate group-hover:text-[#e5a83b] transition-colors">
              {userProfile.fullName || 'Hitesh Kumar'}
            </div>
            <div className="text-[10px] text-[#6c707e] truncate">
              {userProfile.titleSuffix || 'Software Engineer'} • Edit
            </div>
          </div>
        </div>

        {/* Quick Copy Link Icons Row */}
        <div>
          <div className="text-[9px] uppercase font-bold text-[#555866] px-2 mb-1">
            Quick Copy
          </div>
          <div className="flex items-center justify-between px-1">
            <button
              onClick={() => {
                navigator.clipboard.writeText(userProfile.github);
                alert('GitHub URL copied!');
              }}
              title="Copy GitHub URL"
              className="p-1.5 rounded-lg text-[#8a8d98] hover:text-[#e5a83b] hover:bg-[#1a1b22] transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                navigator.clipboard.writeText(userProfile.linkedin);
                alert('LinkedIn copied!');
              }}
              title="Copy LinkedIn"
              className="p-1.5 rounded-lg text-[#8a8d98] hover:text-[#e5a83b] hover:bg-[#1a1b22] transition-colors"
            >
              <Link2 className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                navigator.clipboard.writeText(userProfile.website);
                alert('Portfolio copied!');
              }}
              title="Copy Portfolio"
              className="p-1.5 rounded-lg text-[#8a8d98] hover:text-[#e5a83b] hover:bg-[#1a1b22] transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                navigator.clipboard.writeText(userProfile.email);
                alert('Email copied!');
              }}
              title="Copy Email"
              className="p-1.5 rounded-lg text-[#8a8d98] hover:text-[#e5a83b] hover:bg-[#1a1b22] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
