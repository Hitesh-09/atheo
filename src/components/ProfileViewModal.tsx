'use client';

import React, { useState } from 'react';
import { UserProfile } from '@/types';
import {
  X,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Copy,
  Check,
  Globe,
  Link2,
  Code2,
  Edit2,
  Award,
  Layers,
} from 'lucide-react';

interface ProfileViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onOpenEdit: () => void;
}

export const ProfileViewModal: React.FC<ProfileViewModalProps> = ({
  isOpen,
  onClose,
  profile,
  onOpenEdit,
}) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<'overview' | 'achievements'>('overview');

  if (!isOpen) return null;

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const getCleanUrl = (url: string) => {
    if (!url) return '';
    return url.startsWith('http') ? url : `https://${url}`;
  };

  const initials = profile.fullName
    ? profile.fullName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'HK';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#121216] border border-zinc-800 rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl">
        {/* Top Close Bar */}
        <div className="sticky top-0 bg-[#121216]/95 backdrop-blur-md border-b border-zinc-800/80 px-6 py-3.5 flex items-center justify-between z-10">
          <span className="text-sm font-semibold text-zinc-300">
            @{profile.fullName ? profile.fullName.toLowerCase().replace(/\s+/g, '') : 'profile'}
          </span>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* INSTAGRAM-STYLE PROFILE HEADER */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7">
            {/* Large Circular Avatar */}
            <div className="shrink-0">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-zinc-900 border-2 border-zinc-700 ring-2 ring-zinc-800 ring-offset-2 ring-offset-[#121216] flex items-center justify-center text-2xl sm:text-3xl font-bold text-zinc-100 tracking-tight">
                {initials}
              </div>
            </div>

            {/* Right Column: Name, Stats, Bio */}
            <div className="flex-1 text-center sm:text-left space-y-2.5 w-full">
              {/* Name + Edit Button */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 tracking-tight">
                  {profile.fullName}
                </h2>
                <button
                  onClick={() => {
                    onClose();
                    onOpenEdit();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-sm font-medium border border-zinc-700 transition-colors self-center sm:self-auto"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>
              </div>

              {/* Instagram-style Stats Row */}
              <div className="flex items-center justify-center sm:justify-start gap-8 py-1">
                <div className="text-center sm:text-left">
                  <span className="text-lg font-bold text-zinc-100 block sm:inline sm:mr-1.5">
                    {profile.skills.length}
                  </span>
                  <span className="text-sm text-zinc-400">skills</span>
                </div>
                <div className="text-center sm:text-left">
                  <span className="text-lg font-bold text-zinc-100 block sm:inline sm:mr-1.5">
                    {profile.keyAchievements.length}
                  </span>
                  <span className="text-sm text-zinc-400">achievements</span>
                </div>
                <div className="text-center sm:text-left">
                  <span className="text-lg font-bold text-zinc-100 block sm:inline sm:mr-1.5">
                    3
                  </span>
                  <span className="text-sm text-zinc-400">links</span>
                </div>
              </div>

              {/* Bio Section */}
              <div className="space-y-2">
                <div className="text-base font-semibold text-zinc-200">
                  {profile.titleSuffix}
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
                  {profile.experienceSummary}
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-1 text-sm text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-zinc-500" />
                    {profile.address}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-zinc-500" />
                    {profile.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-zinc-500" />
                    {profile.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* STORY-HIGHLIGHTS STYLE LINKS ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {/* GitHub */}
            <div className="bg-[#09090b] border border-zinc-800 hover:border-zinc-700 p-2.5 rounded-xl flex items-center justify-between transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-200 shrink-0">
                  <Code2 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-semibold text-zinc-100 block">
                    GitHub
                  </span>
                  <span className="text-xs text-zinc-400 font-mono truncate block">
                    {profile.github || 'github.com/Hitesh-09'}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() =>
                    handleCopy(profile.github || 'github.com/Hitesh-09', 'github')
                  }
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
                  title="Copy GitHub URL"
                >
                  {copiedField === 'github' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <a
                  href={getCleanUrl(profile.github || 'github.com/Hitesh-09')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-800"
                  title="Open GitHub"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="bg-[#09090b] border border-zinc-800 hover:border-zinc-700 p-2.5 rounded-xl flex items-center justify-between transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-200 shrink-0">
                  <Link2 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-semibold text-zinc-100 block">
                    LinkedIn
                  </span>
                  <span className="text-xs text-zinc-400 font-mono truncate block">
                    {profile.linkedin}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => handleCopy(profile.linkedin, 'linkedin')}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
                  title="Copy LinkedIn URL"
                >
                  {copiedField === 'linkedin' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <a
                  href={getCleanUrl(profile.linkedin)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-800"
                  title="Open LinkedIn"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Portfolio */}
            <div className="bg-[#09090b] border border-zinc-800 hover:border-zinc-700 p-2.5 rounded-xl flex items-center justify-between transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-200 shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-semibold text-zinc-100 block">
                    Portfolio
                  </span>
                  <span className="text-xs text-zinc-400 font-mono truncate block">
                    {profile.website}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => handleCopy(profile.website, 'portfolio')}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
                  title="Copy Portfolio URL"
                >
                  {copiedField === 'portfolio' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <a
                  href={getCleanUrl(profile.website)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-800"
                  title="Open Portfolio"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* INSTAGRAM-STYLE TABS (SKILLS / ACHIEVEMENTS) */}
          <div className="border-t border-zinc-800/80">
            <div className="flex items-center justify-center gap-8 -mt-px">
              <button
                onClick={() => setActiveSection('overview')}
                className={`flex items-center gap-2 py-3.5 text-xs font-semibold uppercase tracking-wider border-t-2 transition-colors ${
                  activeSection === 'overview'
                    ? 'border-zinc-100 text-zinc-100'
                    : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Skills & Stack</span>
              </button>

              <button
                onClick={() => setActiveSection('achievements')}
                className={`flex items-center gap-2 py-3.5 text-xs font-semibold uppercase tracking-wider border-t-2 transition-colors ${
                  activeSection === 'achievements'
                    ? 'border-zinc-100 text-zinc-100'
                    : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>Achievements</span>
              </button>
            </div>

            {activeSection === 'overview' ? (
              <div className="pt-3 flex flex-wrap gap-1.5">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-[#09090b] text-zinc-200 border border-zinc-800 text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <div className="pt-3 space-y-2">
                {profile.keyAchievements.map((ach, idx) => (
                  <div
                    key={idx}
                    className="bg-[#09090b] p-3 rounded-xl border border-zinc-800 flex items-start gap-2.5 text-xs text-zinc-300 leading-relaxed"
                  >
                    <span className="text-zinc-100 font-bold mt-0.5">•</span>
                    <span>{ach}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
