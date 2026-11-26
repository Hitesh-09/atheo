'use client';

import React, { useState, useEffect } from 'react';
import { Application, ApplicationStatus, JobType, WorkMode } from '@/types';
import { X, Sparkles, Plus, Save, Building, Link2, MapPin, DollarSign } from 'lucide-react';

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
      setSalary('');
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#101726] border border-[#1f2b42] rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 bg-[#101726]/95 backdrop-blur-md border-b border-[#1f2b42] px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Building className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                {initialData ? 'Edit Application' : 'Log New Application'}
              </h3>
              <p className="text-[11px] text-slate-400">
                Track off-campus career links & generate matching cover letters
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

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {/* Company & Role */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Company Name *
              </label>
              <input
                required
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Stripe, DoorDash, Atlassian"
                className="w-full px-3.5 py-2.5 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Job Title / Role *
              </label>
              <input
                required
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Backend Engineer, SWE Intern"
                className="w-full px-3.5 py-2.5 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Job Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-indigo-400" />
                <span>Job Posting / Career Page URL</span>
              </label>
              <input
                type="url"
                value={jobUrl}
                onChange={(e) => setJobUrl(e.target.value)}
                placeholder="https://company.com/careers/job/..."
                className="w-full px-3.5 py-2.5 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-slate-400" />
                <span>Application Portal / Workday URL (Optional)</span>
              </label>
              <input
                type="url"
                value={applicationUrl}
                onChange={(e) => setApplicationUrl(e.target.value)}
                placeholder="https://myworkdayjobs.com/..."
                className="w-full px-3.5 py-2.5 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Status, Job Type, Work Mode */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Application Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
                className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="applied">Applied</option>
                <option value="screening">Screening / OA</option>
                <option value="interview">Interview</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Job Type
              </label>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value as JobType)}
                className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
                <option value="Part-time">Part-time</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Work Mode
              </label>
              <select
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value as WorkMode)}
                className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>
          </div>

          {/* Location, Salary, Fit */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Bengaluru, Remote"
                className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Salary / Compensation
              </label>
              <input
                type="text"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="e.g. ₹20,00,000 / $120,000"
                className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Match / Fit Score ({fitScore}%)
              </label>
              <input
                type="range"
                min="50"
                max="100"
                value={fitScore}
                onChange={(e) => setFitScore(Number(e.target.value))}
                className="w-full h-2 bg-[#090d16] rounded-lg accent-indigo-500 cursor-pointer mt-2"
              />
            </div>
          </div>

          {/* Job Description */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
              Job Description (JD)
            </label>
            <textarea
              rows={3}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste job description text here for quick reference and AI cover letter generation..."
              className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-mono text-[11px]"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
              Referral / Recruiter Notes
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Referral sent by Rahul, OA due on Monday"
              className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[#1f2b42] flex flex-col sm:flex-row items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-[#182338] transition-colors"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSaveAndGenerateClick}
              disabled={!company || !role}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 font-semibold transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Save & Generate Cover Letter</span>
            </button>

            <button
              type="submit"
              disabled={!company || !role}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold shadow-lg shadow-indigo-600/30 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{initialData ? 'Update Application' : 'Save Application'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
