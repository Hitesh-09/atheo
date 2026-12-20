'use client';

import React, { useState } from 'react';
import { UserProfile } from '@/types';
import {
  X,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Copy,
  Check,
  Globe,
  Link2,
  Code2,
  Pencil,
  Sparkles,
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
    setTimeout(() => setCopiedField(null), 1800);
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
    : 'AT';

  const socialLinks = [
    { label: 'Website', value: profile.website, icon: Globe },
    { label: 'LinkedIn', value: profile.linkedin, icon: Link2 },
    { label: 'GitHub', value: profile.github, icon: Code2 },
  ].filter((item) => Boolean(item.value));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative bg-[#0c0c0f] border border-zinc-800/90 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
        {/* Top Subtle Banner */}
        <div className="relative h-28 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.18),_transparent_70%)] border-b border-zinc-800/70">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="absolute top-4 right-4 p-2 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 pb-7 -mt-12 space-y-5">
          {/* Identity Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="relative shrink-0">
                <div className="w-24 h-24 rounded-2xl bg-zinc-900 border border-zinc-700/80 ring-4 ring-[#0c0c0f] flex items-center justify-center text-2xl font-bold text-zinc-100 tracking-tight shadow-xl">
                  {initials}
                </div>
                <span
                  className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#0c0c0f]"
                  title="Active"
                />
              </div>

              <div className="pb-1">
                <h2 className="text-xl font-bold tracking-tight text-zinc-100">
                  {profile.fullName || 'Your Name'}
                </h2>
                <p className="text-xs font-medium text-emerald-400 mt-0.5">
                  {profile.titleSuffix || 'Software Engineer'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenEdit();
              }}
              className="h-9 px-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors self-start sm:self-auto"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Edit Profile</span>
            </button>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {/* About Card */}
            <div className="md:col-span-2 rounded-2xl border border-zinc-800/80 bg-[#121216] p-5 space-y-2">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>About</span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-300">
                {profile.experienceSummary ||
                  'Add a short summary about your experience, stack, and what kind of roles you are targeting.'}
              </p>
            </div>

            {/* Contact Card */}
            <div className="rounded-2xl border border-zinc-800/80 bg-[#121216] p-5 space-y-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Contact
              </div>

              <div className="space-y-2.5 text-xs">
                {profile.email ? (
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.email, 'email')}
                    className="w-full flex items-center justify-between gap-2 text-left text-zinc-300 hover:text-emerald-400 transition-colors group"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Mail className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                      <span className="truncate">{profile.email}</span>
                    </span>
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Copy className="w-3 h-3 text-zinc-600 group-hover:text-zinc-300 shrink-0" />
                    )}
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-zinc-500">
                    <Mail className="w-3.5 h-3.5" />
                    <span>No email added</span>
                  </div>
                )}

                {profile.phone && (
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.phone, 'phone')}
                    className="w-full flex items-center justify-between gap-2 text-left text-zinc-300 hover:text-emerald-400 transition-colors group"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Phone className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                      <span className="truncate">{profile.phone}</span>
                    </span>
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Copy className="w-3 h-3 text-zinc-600 group-hover:text-zinc-300 shrink-0" />
                    )}
                  </button>
                )}

                {profile.address && (
                  <div className="flex items-center gap-2 text-zinc-400">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    <span className="truncate">{profile.address}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Skills Card */}
            <div className="md:col-span-2 rounded-2xl border border-zinc-800/80 bg-[#121216] p-5 space-y-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Skills
              </div>
              {profile.skills && profile.skills.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {profile.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-900 text-zinc-200 border border-zinc-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-zinc-500">No skills added yet.</p>
              )}
            </div>

            {/* Links Card */}
            <div className="rounded-2xl border border-zinc-800/80 bg-[#121216] p-5 space-y-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Links
              </div>
              {socialLinks.length > 0 ? (
                <div className="space-y-2">
                  {socialLinks.map(({ label, value, icon: Icon }) => (
                    <a
                      key={label}
                      href={getCleanUrl(value)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3 py-2 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-emerald-500/40 text-xs text-zinc-200 hover:text-emerald-400 transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-3.5 h-3.5 text-zinc-400" />
                        <span>{label}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-zinc-500">No links added yet.</p>
              )}
            </div>

            {/* Achievements Card */}
            <div className="md:col-span-3 rounded-2xl border border-zinc-800/80 bg-[#121216] p-5 space-y-3">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>Key Achievements</span>
              </div>
              {profile.keyAchievements && profile.keyAchievements.length > 0 ? (
                <ul className="space-y-2">
                  {profile.keyAchievements.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-zinc-300 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-zinc-500">
                  Add your proudest projects, awards, or measurable impact here.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
