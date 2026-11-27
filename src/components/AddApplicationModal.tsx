'use client';

import React, { useState, useEffect } from 'react';
import { Application, ApplicationStatus, JobType, WorkMode } from '@/types';
import { X, Sparkles, Save, Building, Link2 } from 'lucide-react';

interface AddApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (appData: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onSaveAndGenerate: (appData: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: Application | null;
}

export const AddApplicationModal: React.FC<AddApplicationModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onSaveAndGenerate,
  initialData,
}) => {
  const [company, setCompany] = useState('');
  const [jobUrl, setJobUrl] = useState('');
  const [status, setStatus] = useState<ApplicationStatus>('applied');
  const [jobType, setJobType] = useState<JobType>('Full-time');
  const [appliedDate, setAppliedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [jobDescription, setJobDescription] = useState('');

  useEffect(() => {
    if (initialData) {
      setCompany(initialData.company || '');
      setJobUrl(initialData.jobUrl || '');
      setStatus(initialData.status || 'applied');
      setJobType(initialData.jobType || 'Full-time');
      setAppliedDate(
        initialData.appliedDate || new Date().toISOString().split('T')[0]
      );
      setJobDescription(initialData.jobDescription || '');
    } else {
      setCompany('');
      setJobUrl('');
      setStatus('applied');
      setJobType('Full-time');
      setAppliedDate(new Date().toISOString().split('T')[0]);
      setJobDescription('');
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const getPayload = (): Omit<Application, 'id' | 'createdAt' | 'updatedAt'> => ({
    company: company.trim(),
    role: initialData?.role || 'Software Engineer',
    jobUrl: jobUrl.trim(),
    status,
    jobType,
    workMode: 'Remote',
    location: 'Remote',
    jobDescription: jobDescription.trim() || undefined,
    appliedDate: appliedDate || new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company) return;
    onSave(getPayload());
    onClose();
  };

  const handleSaveAndGenerateClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company) return;
    onSaveAndGenerate(getPayload());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#121216] border border-zinc-800 rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 bg-[#16171c]/95 backdrop-blur-md border-b border-[#202229] px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#201d14] border border-[#3b321c] flex items-center justify-center text-zinc-100">
              <Building className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                {initialData ? 'Edit Application' : 'Log Application'}
              </h3>
              <p className="text-[11px] text-[#6c707e]">
                Track company career links & auto-generate matching cover letters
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

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {/* Company Name */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
              Company Name *
            </label>
            <input
              required
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Astro, Stripe, Tinybird"
              className="w-full px-3.5 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
            />
          </div>

          {/* Job Posting / Career URL */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1 flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-zinc-100" />
              <span>Job Posting / Career URL</span>
            </label>
            <input
              type="url"
              value={jobUrl}
              onChange={(e) => setJobUrl(e.target.value)}
              placeholder="https://company.com/careers/..."
              className="w-full px-3.5 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
            />
          </div>

          {/* Status, Type & Date Applied */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
                className="w-full px-3 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              >
                <option value="applied">Applied</option>
                <option value="screening">Screening</option>
                <option value="interview">Interview</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Type
              </label>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value as JobType)}
                className="w-full px-3 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              >
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Date Applied
              </label>
              <input
                type="date"
                value={appliedDate}
                onChange={(e) => setAppliedDate(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
            </div>
          </div>

          {/* Job Description (For Cover Letter) */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
              Job Description (For AI Cover Letter Generation)
            </label>
            <textarea
              rows={7}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste job description text from the company career page..."
              className="w-full px-3.5 py-2.5 bg-[#09090b] border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-600 font-mono text-xs"
            />
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[#202229] flex flex-col sm:flex-row items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 rounded-xl text-[#8a8d98] hover:text-white"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSaveAndGenerateClick}
              disabled={!company}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 font-bold transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Save & Open Cover Letter</span>
            </button>

            <button
              type="submit"
              disabled={!company}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-5 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold transition-colors"
            >
              <Save className="w-4 h-4 stroke-[2.5]" />
              <span>{initialData ? 'Update' : 'Save Application'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
