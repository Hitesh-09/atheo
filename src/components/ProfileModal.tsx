'use client';

import React, { useState } from 'react';
import { UserProfile } from '@/types';
import { X, User, Save, Trash2 } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-[#16171c]/95 backdrop-blur-md border-b border-[#202229] px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#201d14] border border-[#3b321c] flex items-center justify-center text-zinc-100">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                Profile & Cover Letter Info
              </h3>
              <p className="text-[11px] text-[#6c707e]">
                Information used for cover letter tailoring and quick copy
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8a8d98] hover:text-white hover:bg-[#1f2129] transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-3.5 text-xs">
          {/* Basic Identity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Title / Degree
              </label>
              <input
                type="text"
                value={formData.titleSuffix}
                onChange={(e) =>
                  setFormData({ ...formData, titleSuffix: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
            </div>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Phone
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Address
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                GitHub URL
              </label>
              <input
                type="text"
                value={formData.github}
                onChange={(e) =>
                  setFormData({ ...formData, github: e.target.value })
                }
                className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                LinkedIn
              </label>
              <input
                type="text"
                value={formData.linkedin}
                onChange={(e) =>
                  setFormData({ ...formData, linkedin: e.target.value })
                }
                className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Portfolio URL
              </label>
              <input
                type="text"
                value={formData.website}
                onChange={(e) =>
                  setFormData({ ...formData, website: e.target.value })
                }
                className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
              Professional Summary
            </label>
            <textarea
              rows={3}
              value={formData.experienceSummary}
              onChange={(e) =>
                setFormData({ ...formData, experienceSummary: e.target.value })
              }
              className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
            />
          </div>

          {/* Skills */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
              Skills
            </label>
            <div className="flex flex-wrap items-center gap-1.5 p-2.5 bg-[#111216] border border-[#202229] rounded-xl mb-2">
              {formData.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#1d1f27] text-white border border-[#2a2d38] text-[10px]"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="hover:text-[#e56b6b]"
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
                placeholder="Add skill and press Enter..."
                className="flex-1 px-3 py-1.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="px-3 py-1.5 rounded-xl bg-[#201d14] text-zinc-100 font-bold border border-[#3b321c]"
              >
                Add
              </button>
            </div>
          </div>

          {/* Key Achievements */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
              Key Achievements
            </label>
            <div className="space-y-2 mb-2">
              {formData.keyAchievements.map((ach, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-2 p-2.5 bg-[#111216] border border-[#202229] rounded-xl text-zinc-200"
                >
                  <span className="text-[11px] leading-relaxed">• {ach}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveAchievement(idx)}
                    className="p-1 text-zinc-500 hover:text-rose-400 shrink-0"
                    title="Remove achievement"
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
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddAchievement();
                  }
                }}
                placeholder="Add achievement and press Enter..."
                className="flex-1 px-3 py-1.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
              <button
                type="button"
                onClick={handleAddAchievement}
                className="px-3 py-1.5 rounded-xl bg-zinc-800 text-zinc-200 font-bold border border-zinc-700"
              >
                Add
              </button>
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-4 border-t border-[#202229] flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-[#8a8d98] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-bold transition-all"
            >
              <Save className="w-4 h-4 stroke-[2.5]" />
              <span>Save Profile</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
