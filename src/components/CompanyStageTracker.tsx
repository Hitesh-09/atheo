'use client';

import React, { useMemo, useState } from 'react';
import {
  Check,
  ExternalLink,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import { Application, ApplicationStatus } from '@/types';

interface CompanyStageTrackerProps {
  applications: Application[];
  onUpdateStatus: (id: string, newStatus: ApplicationStatus) => void;
  onDeleteApplication: (id: string) => void;
  onViewDetails: (app: Application) => void;
}

const STAGES: { id: Exclude<ApplicationStatus, 'rejected'>; label: string }[] = [
  { id: 'applied', label: 'Applied' },
  { id: 'screening', label: 'Screening' },
  { id: 'interview', label: 'Interview' },
  { id: 'offer', label: 'Offer' },
];

export const CompanyStageTracker: React.FC<CompanyStageTrackerProps> = ({
  applications,
  onUpdateStatus,
  onDeleteApplication,
  onViewDetails,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...applications]
      .filter((app) => {
        if (!q) return true;
        return (
          app.company.toLowerCase().includes(q) ||
          app.role.toLowerCase().includes(q)
        );
      })
      .sort(
        (a, b) =>
          new Date(b.appliedDate || b.createdAt).getTime() -
          new Date(a.appliedDate || a.createdAt).getTime()
      );
  }, [applications, searchQuery]);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative max-w-sm">
        <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search company..."
          className="w-full h-9 pl-9 pr-3.5 rounded-full bg-[#121216] border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-600 transition-colors"
        />
      </div>

      {/* Company Tracking Rows */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-[#121216] py-14 text-center text-xs text-zinc-500">
          No applications to track yet.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((app) => {
            const isRejected = app.status === 'rejected';
            const currentIndex = isRejected
              ? -1
              : STAGES.findIndex((s) => s.id === app.status);

            return (
              <div
                key={app.id}
                className="rounded-2xl border border-zinc-800/80 bg-[#121216] p-4 md:p-5 flex flex-col lg:flex-row lg:items-center gap-5 hover:border-zinc-700/80 transition-colors"
              >
                {/* Company Info */}
                <button
                  type="button"
                  onClick={() => onViewDetails(app)}
                  className="lg:w-56 shrink-0 text-left group"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-zinc-100 group-hover:text-white truncate">
                      {app.company}
                    </span>
                    {isRejected && (
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/25 shrink-0">
                        Rejected
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-0.5 truncate">
                    Applied {formatDate(app.appliedDate)}
                  </div>
                </button>

                {/* Horizontal Stage Stepper */}
                <div className="flex-1 flex items-center min-w-0 overflow-x-auto pb-1">
                  {STAGES.map((stage, idx) => {
                    const isCompleted = !isRejected && idx < currentIndex;
                    const isCurrent = !isRejected && idx === currentIndex;
                    const isLast = idx === STAGES.length - 1;

                    return (
                      <React.Fragment key={stage.id}>
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(app.id, stage.id)}
                          className="flex flex-col items-center gap-1.5 group shrink-0"
                          title={`Set stage to ${stage.label}`}
                        >
                          <div
                            className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center border text-[10px] sm:text-[11px] font-semibold transition-all ${
                              isCompleted
                                ? 'bg-emerald-500 border-emerald-500 text-zinc-950'
                                : isCurrent
                                ? 'bg-zinc-100 border-zinc-100 text-zinc-950 ring-4 ring-zinc-100/15'
                                : 'bg-zinc-900 border-zinc-700 text-zinc-500 group-hover:border-zinc-500 group-hover:text-zinc-300'
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.5]" />
                            ) : (
                              <span>{idx + 1}</span>
                            )}
                          </div>
                          <span
                            className={`text-[10px] sm:text-[11px] font-medium whitespace-nowrap ${
                              isCurrent
                                ? 'text-zinc-100'
                                : isCompleted
                                ? 'text-emerald-400'
                                : 'text-zinc-500 group-hover:text-zinc-300'
                            }`}
                          >
                            {stage.label}
                          </span>
                        </button>

                        {!isLast && (
                          <div
                            className={`flex-1 min-w-[16px] h-0.5 mx-1.5 sm:mx-2 mb-5 rounded-full transition-colors ${
                              !isRejected && idx < currentIndex
                                ? 'bg-emerald-500'
                                : 'bg-zinc-800'
                            }`}
                          />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Quick Actions */}
                <div className="flex items-center justify-end gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateStatus(app.id, isRejected ? 'applied' : 'rejected')
                    }
                    title={isRejected ? 'Restore to Applied' : 'Mark as Rejected'}
                    className={`p-2 rounded-full border transition-colors ${
                      isRejected
                        ? 'border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/20'
                        : 'border-zinc-800 text-zinc-500 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10'
                    }`}
                  >
                    <XCircle className="w-3.5 h-3.5" />
                  </button>

                  {app.jobUrl && (
                    <a
                      href={app.jobUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open job posting"
                      className="p-2 rounded-full border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onDeleteApplication(app.id)}
                    title="Delete application"
                    className="p-2 rounded-full border border-zinc-800 text-zinc-500 hover:text-red-400 hover:bg-zinc-800 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
