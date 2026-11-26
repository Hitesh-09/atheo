'use client';

import React, { useState } from 'react';
import { UserProfile } from '@/types';
import { X, User, Save, Plus, Trash2, Palette, Shield } from 'lucide-react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
}) => {
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [newSkill, setNewSkill] = useState('');
  const [newAchievement, setNewAchievement] = useState('');

  if (!isOpen) return null;

  const handleAddSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, newSkill.trim()],
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((s) => s !== skillToRemove),
    });
  };

  const handleAddAchievement = () => {
    if (newAchievement.trim()) {
      setFormData({
        ...formData,
        keyAchievements: [...formData.keyAchievements, newAchievement.trim()],
      });
      setNewAchievement('');
    }
  };

  const handleRemoveAchievement = (index: number) => {
    setFormData({
      ...formData,
      keyAchievements: formData.keyAchievements.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#101726] border border-[#1f2b42] rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-[#101726]/95 backdrop-blur-md border-b border-[#1f2b42] px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                My Profile & Cover Letter Master
              </h3>
              <p className="text-[11px] text-slate-400">
                Your professional identity referenced by the AI generator
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#182338] transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {/* Basic Identity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                placeholder="e.g. Hitesh Kumar"
                className="w-full px-3.5 py-2.5 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Title / Degree / Specialization
              </label>
              <input
                type="text"
                value={formData.titleSuffix}
                onChange={(e) =>
                  setFormData({ ...formData, titleSuffix: e.target.value })
                }
                placeholder="e.g. Software Engineer, B.Tech"
                className="w-full px-3.5 py-2.5 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="you@domain.com"
                className="w-full px-3.5 py-2.5 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Address & Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                City / Location
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                placeholder="Bangalore, India"
                className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Portfolio / Website
              </label>
              <input
                type="text"
                value={formData.website}
                onChange={(e) =>
                  setFormData({ ...formData, website: e.target.value })
                }
                placeholder="yourportfolio.dev"
                className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                LinkedIn Profile
              </label>
              <input
                type="text"
                value={formData.linkedin}
                onChange={(e) =>
                  setFormData({ ...formData, linkedin: e.target.value })
                }
                placeholder="linkedin.com/in/username"
                className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Skills Tags */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
              Core Technical Skills
            </label>
            <div className="flex flex-wrap items-center gap-1.5 p-2.5 bg-[#090d16] border border-[#1f2b42] rounded-xl mb-2">
              {formData.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#182338] text-indigo-300 border border-[#23314c] text-[11px]"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="hover:text-rose-400"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                placeholder="Add skill (e.g. Next.js, Docker) and press Enter..."
                className="flex-1 px-3 py-1.5 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="px-3 py-1.5 rounded-xl bg-[#182338] hover:bg-[#202f4a] text-white font-medium"
              >
                Add
              </button>
            </div>
          </div>

          {/* Experience Summary */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
              Experience Summary (Referenced for Cover Letter Body)
            </label>
            <textarea
              rows={3}
              value={formData.experienceSummary}
              onChange={(e) =>
                setFormData({ ...formData, experienceSummary: e.target.value })
              }
              className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Key Achievements */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
              Key Achievements & Metrics (Used for Bullet Points)
            </label>
            <div className="space-y-2 mb-2">
              {formData.keyAchievements.map((ach, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 bg-[#090d16] p-2.5 rounded-xl border border-[#1f2b42]"
                >
                  <span className="text-indigo-400 font-bold">•</span>
                  <span className="flex-1 text-slate-300 text-[11px]">{ach}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveAchievement(idx)}
                    className="text-slate-500 hover:text-rose-400 p-0.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newAchievement}
                onChange={(e) => setNewAchievement(e.target.value)}
                placeholder="Add bullet achievement with metrics (e.g. Scaled database throughput by 40%)..."
                className="flex-1 px-3 py-1.5 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
              <button
                type="button"
                onClick={handleAddAchievement}
                className="px-3 py-1.5 rounded-xl bg-[#182338] hover:bg-[#202f4a] text-white font-medium"
              >
                Add
              </button>
            </div>
          </div>

          {/* Footer Save */}
          <div className="pt-4 border-t border-[#1f2b42] flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-[#182338]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-600/30 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Save Profile</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
