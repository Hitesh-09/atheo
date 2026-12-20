'use client';

import React from 'react';
import { Application, ApplicationStatus } from '@/types';
import {
  ExternalLink,
  Sparkles,
  MoreVertical,
  Calendar,
  Building,
  Edit2,
  Trash2,
  ArrowRight,
  Briefcase,
} from 'lucide-react';

interface KanbanBoardProps {
  applications: Application[];
  onUpdateStatus: (id: string, newStatus: ApplicationStatus) => void;
  onEditApplication: (app: Application) => void;
  onDeleteApplication: (id: string) => void;
  onGenerateCoverLetter: (app: Application) => void;
  onViewDetails: (app: Application) => void;
}

interface ColumnConfig {
  id: ApplicationStatus;
  title: string;
  color: string;
  badgeBg: string;
}

const COLUMNS: ColumnConfig[] = [
  {
    id: 'applied',
    title: 'Applied',
    color: 'border-blue-500 text-blue-400',
    badgeBg: 'bg-blue-500/20 text-blue-400',
  },
  {
    id: 'screening',
    title: 'Screening / Assessment',
    color: 'border-cyan-500 text-cyan-400',
    badgeBg: 'bg-cyan-500/20 text-cyan-400',
  },
  {
    id: 'interview',
    title: 'Interview Rounds',
    color: 'border-amber-500 text-amber-400',
    badgeBg: 'bg-amber-500/20 text-amber-400',
  },
  {
    id: 'offer',
    title: 'Offers',
    color: 'border-emerald-500 text-emerald-400',
    badgeBg: 'bg-emerald-500/20 text-emerald-400',
  },
  {
    id: 'rejected',
    title: 'Rejected / Archived',
    color: 'border-rose-500 text-rose-400',
    badgeBg: 'bg-rose-500/20 text-rose-400',
  },
];

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  applications,
  onUpdateStatus,
  onEditApplication,
  onDeleteApplication,
  onGenerateCoverLetter,
  onViewDetails,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
      {COLUMNS.map((col) => {
        const colApps = applications.filter((app) => app.status === col.id);

        return (
          <div
            key={col.id}
            className="bg-[#121216] border border-zinc-800/80 rounded-2xl p-3 flex flex-col min-h-[460px]"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800/80">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    col.id === 'applied'
                      ? 'bg-blue-500'
                      : col.id === 'screening'
                      ? 'bg-cyan-400'
                      : col.id === 'interview'
                      ? 'bg-amber-400'
                      : col.id === 'offer'
                      ? 'bg-emerald-400'
                      : 'bg-rose-500'
                  }`}
                />
                <h3 className="text-xs font-semibold text-zinc-100">
                  {col.title}
                </h3>
              </div>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${col.badgeBg}`}
              >
                {colApps.length}
              </span>
            </div>

            {/* Applications List */}
            <div className="space-y-3 flex-1">
              {colApps.length === 0 ? (
                <div className="h-32 border border-dashed border-zinc-800 rounded-xl flex items-center justify-center text-zinc-500 text-xs">
                  No applications
                </div>
              ) : (
                colApps.map((app) => (
                  <div
                    key={app.id}
                    onClick={() => onViewDetails(app)}
                    className="bg-[#141d30] hover:bg-[#182338] border border-[#223049] hover:border-indigo-500/50 rounded-xl p-3.5 cursor-pointer transition-all shadow-md group relative"
                  >
                    {/* Header: Company & Direct Link */}
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="font-semibold text-white text-xs group-hover:text-indigo-300 transition-colors line-clamp-1">
                        {app.company}
                      </div>
                      {app.jobUrl && (
                        <a
                          href={app.jobUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          title="Open job career posting"
                          className="text-slate-400 hover:text-indigo-400 p-0.5 rounded"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    {/* Role */}
                    <div className="text-xs font-medium text-slate-300 mb-2 line-clamp-2">
                      {app.role}
                    </div>

                    {/* Meta tags */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-3 text-[10px]">
                      <span className="px-1.5 py-0.5 rounded bg-[#101726] text-slate-400 border border-[#1b263b]">
                        {app.jobType}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-[#101726] text-slate-400 border border-[#1b263b]">
                        {app.workMode}
                      </span>
                      {app.fitScore && (
                        <span className="px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">
                          {app.fitScore}% Fit
                        </span>
                      )}
                    </div>

                    {/* Bottom row: Date & Quick Actions */}
                    <div
                      className="pt-2 border-t border-[#1e2a40] flex items-center justify-between text-[11px]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="text-slate-500 text-[10px]">
                        {app.appliedDate || 'Recent'}
                      </span>

                      <div className="flex items-center gap-1">
                        {/* Cover Letter shortcut */}
                        <button
                          onClick={() => onGenerateCoverLetter(app)}
                          title="Generate Cover Letter"
                          className="p-1 rounded text-slate-400 hover:text-indigo-400 hover:bg-[#1e2b42] transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                        </button>

                        {/* Move stage dropdown */}
                        <select
                          value={app.status}
                          onChange={(e) =>
                            onUpdateStatus(app.id, e.target.value as ApplicationStatus)
                          }
                          className="bg-[#0b101c] border border-[#223049] text-[10px] text-slate-300 rounded px-1.5 py-0.5 outline-none cursor-pointer hover:border-indigo-500"
                        >
                          <option value="applied">Applied</option>
                          <option value="screening">Screening</option>
                          <option value="interview">Interview</option>
                          <option value="offer">Offer</option>
                          <option value="rejected">Rejected</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
