'use client';

import React, { useState, useEffect } from 'react';
import { Application } from '@/types';
import { X, Building, Link2, Calendar, Save } from 'lucide-react';

interface AddApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (appData: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onSaveAndGenerate?: (appData: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: Application | null;
}

export const AddApplicationModal: React.FC<AddApplicationModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
}) => {
  const [company, setCompany] = useState('');
  const [jobUrl, setJobUrl] = useState('');
  const [appliedDate, setAppliedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [jobDescription, setJobDescription] = useState('');

  useEffect(() => {
    if (initialData) {
      setCompany(initialData.company || '');
      setJobUrl(initialData.jobUrl || '');
      setAppliedDate(
        initialData.appliedDate || new Date().toISOString().split('T')[0]
      );
      setJobDescription(initialData.jobDescription || '');
    } else {
      setCompany('');
      setJobUrl('');
      setAppliedDate(new Date().toISOString().split('T')[0]);
      setJobDescription('');
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim()) return;
    onSave({
      company: company.trim(),
      role: initialData?.role || 'Software Engineer',
      jobUrl: jobUrl.trim(),
      status: initialData?.status || 'applied',
      jobType: initialData?.jobType || 'Full-time',
      workMode: initialData?.workMode || 'Remote',
      location: initialData?.location || 'Remote',
      jobDescription: jobDescription.trim() || undefined,
      appliedDate: appliedDate || new Date().toISOString().split('T')[0],
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="bg-[#121216] border border-zinc-800/90 rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-100">
              <Building className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-100 tracking-tight">
                {initialData ? 'Edit Application' : 'Log Application'}
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                Save a new application to your tracker
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-full text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800/80 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-4">
          {/* Company Name */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-medium text-zinc-400">
              Company Name <span className="text-zinc-500">*</span>
            </label>
            <input
              required
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Stripe, Linear, Vercel"
              className="w-full h-10 px-3.5 bg-[#09090b] border border-zinc-800 rounded-xl text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
            />
          </div>

          {/* Job URL */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-medium text-zinc-400 flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-zinc-500" />
              <span>Job Posting URL</span>
            </label>
            <input
              type="url"
              value={jobUrl}
              onChange={(e) => setJobUrl(e.target.value)}
              placeholder="https://company.com/careers/..."
              className="w-full h-10 px-3.5 bg-[#09090b] border border-zinc-800 rounded-xl text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
            />
          </div>

          {/* Date Applied */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-medium text-zinc-400 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-zinc-500" />
              <span>Date Applied</span>
            </label>
            <input
              type="date"
              value={appliedDate}
              onChange={(e) => setAppliedDate(e.target.value)}
              className="w-full h-10 px-3.5 bg-[#09090b] border border-zinc-800 rounded-xl text-sm text-zinc-100 focus:outline-none focus:border-zinc-500 transition-colors"
            />
          </div>

          {/* Job Description */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-medium text-zinc-400">
              Job Description <span className="text-zinc-600">(optional)</span>
            </label>
            <textarea
              rows={5}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description or key notes..."
              className="w-full px-3.5 py-2.5 bg-[#09090b] border border-zinc-800 rounded-xl text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500 resize-none transition-colors"
            />
          </div>

          {/* Actions */}
          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-full text-xs font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80 transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!company.trim()}
              className="h-9 px-5 rounded-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-950 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Save className="w-3.5 h-3.5 stroke-[2.25]" />
              <span>{initialData ? 'Update' : 'Save Application'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
