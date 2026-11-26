'use client';

import React from 'react';
import { Application, ApplicationStatus } from '@/types';
import {
  X,
  Building,
  ExternalLink,
  Calendar,
  Sparkles,
  Edit2,
  Trash2,
  Copy,
  Check,
  MapPin,
  Briefcase,
  DollarSign,
  FileText,
} from 'lucide-react';

interface ApplicationDetailsModalProps {
  application: Application | null;
  onClose: () => void;
  onEdit: (app: Application) => void;
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, newStatus: ApplicationStatus) => void;
  onGenerateCoverLetter: (app: Application) => void;
}

export const ApplicationDetailsModal: React.FC<ApplicationDetailsModalProps> = ({
  application,
  onClose,
  onEdit,
  onDelete,
  onUpdateStatus,
  onGenerateCoverLetter,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!application) return null;

  const handleCopyLink = () => {
    const link = application.jobUrl || application.applicationUrl || '';
    if (link) {
      navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#101726] border border-[#1f2b42] rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-[#101726]/95 backdrop-blur-md border-b border-[#1f2b42] px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#182338] border border-[#23314c] flex items-center justify-center font-bold text-sm text-indigo-400">
              {application.company.charAt(0)}
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {application.company}
              </h3>
              <p className="text-xs text-slate-400">{application.role}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#182338] transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Details Body */}
        <div className="p-6 space-y-5 text-xs">
          {/* Status & Match */}
          <div className="flex items-center justify-between bg-[#0b101c] p-3.5 rounded-2xl border border-[#1b2538]">
            <div>
              <span className="text-[11px] text-slate-400 block mb-1">
                Current Pipeline Status
              </span>
              <select
                value={application.status}
                onChange={(e) =>
                  onUpdateStatus(application.id, e.target.value as ApplicationStatus)
                }
                className="bg-[#141d30] border border-[#253552] text-xs font-semibold text-white px-3 py-1.5 rounded-xl outline-none cursor-pointer"
              >
                <option value="applied">Applied</option>
                <option value="screening">Screening / OA</option>
                <option value="interview">Interview Rounds</option>
                <option value="offer">Offer Received</option>
                <option value="rejected">Rejected / Closed</option>
              </select>
            </div>

            <div className="text-right">
              <span className="text-[11px] text-slate-400 block mb-1">
                Match Score
              </span>
              <span className="text-sm font-bold text-indigo-400 px-2.5 py-1 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                {application.fitScore || 90}% Match
              </span>
            </div>
          </div>

          {/* Meta grid */}
          <div className="grid grid-cols-2 gap-3 text-slate-300">
            <div className="bg-[#141d30] p-3 rounded-xl border border-[#1f2b42]">
              <span className="text-[10px] text-slate-500 uppercase block mb-0.5">
                Job Type & Mode
              </span>
              <span className="font-medium text-white">
                {application.jobType} • {application.workMode}
              </span>
            </div>

            <div className="bg-[#141d30] p-3 rounded-xl border border-[#1f2b42]">
              <span className="text-[10px] text-slate-500 uppercase block mb-0.5">
                Location
              </span>
              <span className="font-medium text-white">
                {application.location || 'Remote'}
              </span>
            </div>

            <div className="bg-[#141d30] p-3 rounded-xl border border-[#1f2b42]">
              <span className="text-[10px] text-slate-500 uppercase block mb-0.5">
                Salary Range
              </span>
              <span className="font-medium text-white">
                {application.salary || 'Not specified'}
              </span>
            </div>

            <div className="bg-[#141d30] p-3 rounded-xl border border-[#1f2b42]">
              <span className="text-[10px] text-slate-500 uppercase block mb-0.5">
                Date Applied
              </span>
              <span className="font-medium text-white">
                {application.appliedDate}
              </span>
            </div>
          </div>

          {/* Direct Career URL */}
          {application.jobUrl && (
            <div>
              <span className="text-[11px] text-slate-400 font-semibold block mb-1.5">
                Saved Career Page URL (Link Vault)
              </span>
              <div className="flex items-center justify-between gap-2 bg-[#090d16] border border-[#1f2b42] p-2.5 rounded-xl">
                <span className="text-[11px] text-indigo-300 truncate font-mono">
                  {application.jobUrl}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={handleCopyLink}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#182338]"
                    title="Copy Link"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <a
                    href={application.jobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10"
                    title="Open Career Page"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Notes */}
          {application.notes && (
            <div>
              <span className="text-[11px] text-slate-400 font-semibold block mb-1">
                Referral & Process Notes
              </span>
              <div className="bg-[#090d16] p-3 rounded-xl border border-[#1f2b42] text-slate-300">
                {application.notes}
              </div>
            </div>
          )}

          {/* Job Description Preview */}
          {application.jobDescription && (
            <div>
              <span className="text-[11px] text-slate-400 font-semibold block mb-1">
                Saved Job Description
              </span>
              <div className="bg-[#090d16] p-3 rounded-xl border border-[#1f2b42] text-slate-400 max-h-36 overflow-y-auto font-mono text-[11px]">
                {application.jobDescription}
              </div>
            </div>
          )}

          {/* Footer Action Bar */}
          <div className="pt-4 border-t border-[#1f2b42] flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  onEdit(application);
                  onClose();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-[#182338] transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => {
                  onDelete(application.id);
                  onClose();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-[#182338] transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>

            <button
              onClick={() => {
                onGenerateCoverLetter(application);
                onClose();
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 text-white font-semibold shadow-lg shadow-indigo-600/30 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tailor Cover Letter</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
