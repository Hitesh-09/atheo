'use client';

import React, { useState } from 'react';
import { Application, ApplicationStatus } from '@/types';
import {
  Search,
  ExternalLink,
  Sparkles,
  MoreVertical,
  Trash2,
  Edit2,
  Calendar,
  Building,
  CheckCircle,
  Clock,
  XCircle,
  FileText,
  Copy,
  Check,
} from 'lucide-react';

interface ApplicationsTableProps {
  applications: Application[];
  onUpdateStatus: (id: string, newStatus: ApplicationStatus) => void;
  onEditApplication: (app: Application) => void;
  onDeleteApplication: (id: string) => void;
  onGenerateCoverLetter: (app: Application) => void;
  onViewDetails: (app: Application) => void;
}

export const ApplicationsTable: React.FC<ApplicationsTableProps> = ({
  applications,
  onUpdateStatus,
  onEditApplication,
  onDeleteApplication,
  onGenerateCoverLetter,
  onViewDetails,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredApps = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase()) ||
      app.location.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' ? true : app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'applied':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'screening':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
      case 'interview':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'offer':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'rejected':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  const handleCopyLink = (app: Application, e: React.MouseEvent) => {
    e.stopPropagation();
    const link = app.jobUrl || app.applicationUrl || '';
    if (link) {
      navigator.clipboard.writeText(link);
      setCopiedId(app.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const formatRelativeTime = (dateStr: string) => {
    if (!dateStr) return 'Recently';
    const date = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 30) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="space-y-4">
      {/* Search and Filters Bar (SpeedyApply style) */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#101726] border border-[#1f2b42] p-3 rounded-2xl">
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company, job role, or location..."
            className="w-full pl-10 pr-4 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: 'All', count: applications.length },
            {
              id: 'applied',
              label: 'Applied',
              count: applications.filter((a) => a.status === 'applied').length,
            },
            {
              id: 'screening',
              label: 'Screening',
              count: applications.filter((a) => a.status === 'screening').length,
            },
            {
              id: 'interview',
              label: 'Interview',
              count: applications.filter((a) => a.status === 'interview').length,
            },
            {
              id: 'offer',
              label: 'Offers',
              count: applications.filter((a) => a.status === 'offer').length,
            },
            {
              id: 'rejected',
              label: 'Rejected',
              count: applications.filter((a) => a.status === 'rejected').length,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                statusFilter === tab.id
                  ? 'bg-[#1e293b] text-white border border-[#3b4c68]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#141d30]'
              }`}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/40 text-slate-300">
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-[#101726] border border-[#1f2b42] rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0c1220] border-b border-[#1f2b42] text-slate-400 font-medium">
              <tr>
                <th className="py-3.5 px-4">Job Role</th>
                <th className="py-3.5 px-4">Company & Careers Link</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Fit Score</th>
                <th className="py-3.5 px-4">Applied</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#182338]">
              {filteredApps.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    <p className="text-sm font-medium">No applications found</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {search || statusFilter !== 'all'
                        ? 'Try clearing your search or filter.'
                        : 'Click "+ Log Application" to add your first job!'}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredApps.map((app) => (
                  <tr
                    key={app.id}
                    onClick={() => onViewDetails(app)}
                    className="hover:bg-[#141d30]/70 cursor-pointer transition-colors group"
                  >
                    {/* Job Role */}
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        {app.role}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                        <span className="px-1.5 py-0.5 rounded bg-[#182236] text-slate-300">
                          {app.jobType}
                        </span>
                        <span>•</span>
                        <span>{app.workMode}</span>
                        {app.location && (
                          <>
                            <span>•</span>
                            <span className="truncate max-w-[140px]">
                              {app.location}
                            </span>
                          </>
                        )}
                      </div>
                    </td>

                    {/* Company and Direct Career URL */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-200">
                          {app.company}
                        </span>
                        {app.jobUrl && (
                          <a
                            href={app.jobUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title="Open company career posting"
                            className="text-indigo-400 hover:text-indigo-300 transition-colors p-1 rounded hover:bg-indigo-500/10"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                        {app.salary && <span>{app.salary}</span>}
                        {app.salary && <span>•</span>}
                        <button
                          onClick={(e) => handleCopyLink(app, e)}
                          className="hover:text-slate-300 flex items-center gap-1 transition-colors"
                        >
                          {copiedId === app.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied Link</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy link</span>
                            </>
                          )}
                        </button>
                      </div>
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={app.status}
                        onChange={(e) =>
                          onUpdateStatus(app.id, e.target.value as ApplicationStatus)
                        }
                        className={`text-xs font-semibold px-2.5 py-1 rounded-lg border outline-none cursor-pointer transition-all bg-[#0e1627] ${getStatusBadge(
                          app.status
                        )}`}
                      >
                        <option value="applied">Applied</option>
                        <option value="screening">Screening</option>
                        <option value="interview">Interview</option>
                        <option value="offer">Offer</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>

                    {/* Fit Score */}
                    <td className="py-3.5 px-4">
                      {app.fitScore ? (
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-medium">
                          <span>{app.fitScore}%</span>
                        </div>
                      ) : (
                        <span className="text-slate-500">—</span>
                      )}
                    </td>

                    {/* Applied Date */}
                    <td className="py-3.5 px-4 text-slate-400 whitespace-nowrap">
                      <div>{formatRelativeTime(app.appliedDate)}</div>
                      <div className="text-[10px] text-slate-500">
                        {app.appliedDate}
                      </div>
                    </td>

                    {/* Actions */}
                    <td
                      className="py-3.5 px-4 text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-end gap-1">
                        {/* Cover Letter Studio Generator button */}
                        <button
                          onClick={() => onGenerateCoverLetter(app)}
                          title="Generate Cover Letter for this role"
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 border border-indigo-500/30 text-xs font-medium transition-all"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                          <span className="hidden md:inline">Cover Letter</span>
                        </button>

                        {/* Edit Button */}
                        <button
                          onClick={() => onEditApplication(app)}
                          title="Edit application"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#1e293b] transition-all"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        {/* Delete Button */}
                        <button
                          onClick={() => onDeleteApplication(app.id)}
                          title="Delete application"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-[#1e293b] transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
