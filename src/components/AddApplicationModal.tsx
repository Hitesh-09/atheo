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
  const [role, setRole] = useState('');
  const [jobUrl, setJobUrl] = useState('');
  const [applicationUrl, setApplicationUrl] = useState('');
  const [status, setStatus] = useState<ApplicationStatus>('applied');
  const [jobType, setJobType] = useState<JobType>('Full-time');
  const [workMode, setWorkMode] = useState<WorkMode>('Remote');
  const [location, setLocation] = useState('Remote');
  const [salary, setSalary] = useState('');
  const [fitScore, setFitScore] = useState<number>(90);
  const [jobDescription, setJobDescription] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialData) {
      setCompany(initialData.company || '');
      setRole(initialData.role || '');
      setJobUrl(initialData.jobUrl || '');
      setApplicationUrl(initialData.applicationUrl || '');
      setStatus(initialData.status || 'applied');
      setJobType(initialData.jobType || 'Full-time');
      setWorkMode(initialData.workMode || 'Remote');
      setLocation(initialData.location || 'Remote');
      setSalary(initialData.salary || '');
      setFitScore(initialData.fitScore || 90);
      setJobDescription(initialData.jobDescription || '');
      setNotes(initialData.notes || '');
    } else {
      setCompany('');
      setRole('');
      setJobUrl('');
      setApplicationUrl('');
      setStatus('applied');
      setJobType('Full-time');
      setWorkMode('Remote');
      setLocation('Bengaluru / Remote');
      setSalary('$145,000 - $170,000');
      setFitScore(90);
      setJobDescription('');
      setNotes('');
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const getPayload = (): Omit<Application, 'id' | 'createdAt' | 'updatedAt'> => ({
    company: company.trim(),
    role: role.trim(),
    jobUrl: jobUrl.trim(),
    applicationUrl: applicationUrl.trim() || undefined,
    status,
    jobType,
    workMode,
    location: location.trim(),
    salary: salary.trim() || undefined,
    fitScore: Number(fitScore) || undefined,
    jobDescription: jobDescription.trim() || undefined,
    notes: notes.trim() || undefined,
    appliedDate: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !role) return;
    onSave(getPayload());
    onClose();
  };

  const handleSaveAndGenerateClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !role) return;
    onSaveAndGenerate(getPayload());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 bg-[#16171c]/95 backdrop-blur-md border-b border-[#202229] px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#201d14] border border-[#3b321c] flex items-center justify-center text-[#e5a83b]">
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
        <form onSubmit={handleSubmit} className="p-6 space-y-3.5 text-xs">
          {/* Company & Role */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                className="w-full px-3.5 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-[#e5a83b]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Role Title *
              </label>
              <input
                required
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Senior Software Engineer"
                className="w-full px-3.5 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-[#e5a83b]"
              />
            </div>
          </div>

          {/* Job Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1 flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-[#e5a83b]" />
                <span>Job Posting / Career URL</span>
              </label>
              <input
                type="url"
                value={jobUrl}
                onChange={(e) => setJobUrl(e.target.value)}
                placeholder="https://company.com/careers/..."
                className="w-full px-3.5 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-[#e5a83b]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Salary
              </label>
              <input
                type="text"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="e.g. $145,000 - $170,000"
                className="w-full px-3.5 py-2.5 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-[#e5a83b]"
              />
            </div>
          </div>

          {/* Status, Job Type, Work Mode */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
                className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-[#e5a83b]"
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
                className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-[#e5a83b]"
              >
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Fit Score ({fitScore}%)
              </label>
              <input
                type="range"
                min="50"
                max="100"
                value={fitScore}
                onChange={(e) => setFitScore(Number(e.target.value))}
                className="w-full h-2 bg-[#111216] rounded-lg accent-[#e5a83b] cursor-pointer mt-2"
              />
            </div>
          </div>

          {/* Job Description */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
              Job Description (for AI Cover Letter generation)
            </label>
            <textarea
              rows={3}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste job description text from the company career page..."
              className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white placeholder-[#555866] focus:outline-none focus:border-[#e5a83b] font-mono text-[11px]"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
              Notes / Referral
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Applied via career page, referred by team lead"
              className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-[#e5a83b]"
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
              disabled={!company || !role}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#201d14] hover:bg-[#2e2717] text-[#e5a83b] border border-[#3b321c] font-bold transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Save & Open Cover Letter</span>
            </button>

            <button
              type="submit"
              disabled={!company || !role}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-[#e5a83b] hover:bg-[#d69a30] text-[#111216] font-bold transition-all"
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
