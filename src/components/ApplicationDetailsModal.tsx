'use client';

import React from 'react';
import { Application, ApplicationStatus } from '@/types';
import {
  X,
  ExternalLink,
  Sparkles,
  Edit2,
  Trash2,
  Copy,
  Check,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-[#16171c]/95 backdrop-blur-md border-b border-[#202229] px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#111216] border border-[#202229] flex items-center justify-center font-bold text-sm text-[#e5a83b]">
              {application.company.charAt(0)}
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                {application.company}
              </h3>
              <p className="text-[11px] text-[#6c707e]">
                Applied on {application.appliedDate || 'Recently'}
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

        {/* Details Body */}
        <div className="p-6 space-y-4 text-xs">
          {/* Status Selector */}
          <div className="bg-[#111216] p-3.5 rounded-xl border border-[#202229] flex items-center justify-between">
            <span className="text-[11px] text-[#8a8d98]">Application Status</span>
            <select
              value={application.status}
              onChange={(e) =>
                onUpdateStatus(application.id, e.target.value as ApplicationStatus)
              }
              className="bg-[#16171c] border border-[#262832] text-xs font-semibold text-white px-3 py-1.5 rounded-lg outline-none cursor-pointer"
            >
              <option value="applied">Applied</option>
              <option value="screening">Screening</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {/* Direct Career Link */}
          {application.jobUrl && (
            <div>
              <span className="text-[10px] uppercase font-bold text-[#6c707e] block mb-1">
                Saved Career Link
              </span>
              <div className="flex items-center justify-between gap-2 bg-[#111216] border border-[#202229] p-2.5 rounded-xl">
                <span className="text-[11px] text-[#8a8d98] truncate font-mono">
                  {application.jobUrl}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={handleCopyLink}
                    className="p-1.5 rounded-lg text-[#8a8d98] hover:text-white"
                    title="Copy Link"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-[#54cf88]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <a
                    href={application.jobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-[#e5a83b] hover:bg-[#201d14]"
                    title="Open Career Page"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Job Description */}
          {application.jobDescription && (
            <div>
              <span className="text-[10px] uppercase font-bold text-[#6c707e] block mb-1">
                Job Description
              </span>
              <div className="bg-[#111216] p-3 rounded-xl border border-[#202229] text-[#8a8d98] max-h-40 overflow-y-auto font-mono text-[11px]">
                {application.jobDescription}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 border-t border-[#202229] flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  onEdit(application);
                  onClose();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-[#8a8d98] hover:text-white transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => {
                  onDelete(application.id);
                  onClose();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-[#8a8d98] hover:text-[#e56b6b] transition-colors"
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
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#e5a83b] hover:bg-[#d69a30] text-[#111216] font-bold transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Tailor Cover Letter</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
