'use client';

import React, { useState } from 'react';
import { UserProfile } from '@/types';
import {
  X,
  User,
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-[#16171c]/95 backdrop-blur-md border-b border-[#202229] px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1e2029] border border-[#2a2d38] flex items-center justify-center font-bold text-sm text-[#e5a83b]">
              {profile.fullName
                ? profile.fullName
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)
                : 'HK'}
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span>{profile.fullName}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#e5a83b]/10 text-[#e5a83b] border border-[#e5a83b]/20">
                  Profile Details
                </span>
              </h3>
              <p className="text-[11px] text-[#6c707e]">{profile.titleSuffix}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8a8d98] hover:text-white hover:bg-[#1f2129] transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile Content (Read Only) */}
        <div className="p-6 space-y-5 text-xs">
          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="bg-[#111216] border border-[#202229] p-3 rounded-xl flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#e5a83b] shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="text-[9px] uppercase font-bold text-[#6c707e] block">
                  Email
                </span>
                <span className="text-white truncate block font-medium">
                  {profile.email}
                </span>
              </div>
            </div>

            <div className="bg-[#111216] border border-[#202229] p-3 rounded-xl flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#e5a83b] shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="text-[9px] uppercase font-bold text-[#6c707e] block">
                  Phone
                </span>
                <span className="text-white truncate block font-medium">
                  {profile.phone}
                </span>
              </div>
            </div>

            <div className="bg-[#111216] border border-[#202229] p-3 rounded-xl flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#e5a83b] shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="text-[9px] uppercase font-bold text-[#6c707e] block">
                  Location
                </span>
                <span className="text-white truncate block font-medium">
                  {profile.address}
                </span>
              </div>
            </div>
          </div>

          {/* Online Links: GitHub, LinkedIn, Portfolio */}
          <div>
            <span className="text-[10px] uppercase font-bold text-[#6c707e] block mb-2">
              Profiles & Links
            </span>
            <div className="space-y-2">
              {/* GitHub Link (Prominently featured) */}
              <div className="bg-[#111216] border border-[#202229] p-3 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-1.5 rounded-lg bg-[#1a1b22] text-[#e5a83b]">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-white block">
                      GitHub
                    </span>
                    <span className="text-[#8a8d98] font-mono text-[11px] truncate block">
                      {profile.github || 'github.com/Hitesh-09'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() =>
                      handleCopy(profile.github || 'github.com/Hitesh-09', 'github')
                    }
                    className="p-1.5 rounded-lg text-[#8a8d98] hover:text-white"
                    title="Copy GitHub URL"
                  >
                    {copiedField === 'github' ? (
                      <Check className="w-3.5 h-3.5 text-[#54cf88]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <a
                    href={getCleanUrl(profile.github || 'github.com/Hitesh-09')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-[#e5a83b] hover:bg-[#201d14]"
                    title="Open GitHub"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* LinkedIn Link */}
              <div className="bg-[#111216] border border-[#202229] p-3 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-1.5 rounded-lg bg-[#1a1b22] text-[#e5a83b]">
                    <Link2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-white block">
                      LinkedIn
                    </span>
                    <span className="text-[#8a8d98] font-mono text-[11px] truncate block">
                      {profile.linkedin}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleCopy(profile.linkedin, 'linkedin')}
                    className="p-1.5 rounded-lg text-[#8a8d98] hover:text-white"
                    title="Copy LinkedIn URL"
                  >
                    {copiedField === 'linkedin' ? (
                      <Check className="w-3.5 h-3.5 text-[#54cf88]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <a
                    href={getCleanUrl(profile.linkedin)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-[#e5a83b] hover:bg-[#201d14]"
                    title="Open LinkedIn"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Portfolio Link */}
              <div className="bg-[#111216] border border-[#202229] p-3 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-1.5 rounded-lg bg-[#1a1b22] text-[#e5a83b]">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-white block">
                      Portfolio
                    </span>
                    <span className="text-[#8a8d98] font-mono text-[11px] truncate block">
                      {profile.website}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleCopy(profile.website, 'portfolio')}
                    className="p-1.5 rounded-lg text-[#8a8d98] hover:text-white"
                    title="Copy Portfolio URL"
                  >
                    {copiedField === 'portfolio' ? (
                      <Check className="w-3.5 h-3.5 text-[#54cf88]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <a
                    href={getCleanUrl(profile.website)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-[#e5a83b] hover:bg-[#201d14]"
                    title="Open Portfolio"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <span className="text-[10px] uppercase font-bold text-[#6c707e] block mb-2">
              Skills
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-lg bg-[#111216] text-[#e5a83b] border border-[#202229] text-[11px] font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Experience Summary */}
          <div>
            <span className="text-[10px] uppercase font-bold text-[#6c707e] block mb-1.5">
              Professional Summary
            </span>
            <div className="bg-[#111216] p-3 rounded-xl border border-[#202229] text-[#8a8d98] text-[11px] leading-relaxed">
              {profile.experienceSummary}
            </div>
          </div>

          {/* Key Achievements */}
          <div>
            <span className="text-[10px] uppercase font-bold text-[#6c707e] block mb-1.5">
              Key Achievements
            </span>
            <div className="space-y-1.5">
              {profile.keyAchievements.map((ach, idx) => (
                <div
                  key={idx}
                  className="bg-[#111216] p-2.5 rounded-xl border border-[#202229] flex items-start gap-2 text-[11px] text-[#8a8d98]"
                >
                  <span className="text-[#e5a83b] font-bold">•</span>
                  <span>{ach}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Switcher to Edit */}
          <div className="pt-4 border-t border-[#202229] flex items-center justify-between">
            <span className="text-[11px] text-[#6c707e]">
              Click below to edit your details anytime
            </span>

            <button
              onClick={() => {
                onClose();
                onOpenEdit();
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#201d14] hover:bg-[#2e2717] text-[#e5a83b] border border-[#3b321c] font-bold transition-all"
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>Edit Details</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
