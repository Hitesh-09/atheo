'use client';

import React, { useMemo, useState } from 'react';
import { ChevronDown, ExternalLink, Search } from 'lucide-react';
import { Application, ApplicationStatus } from '@/types';

interface JobsPageProps {
  applications: Application[];
  onViewDetails?: (app: Application) => void;
}

type CategoryPill = 'all' | 'applied' | 'screening' | 'interview' | 'offer' | 'rejected';

const CATEGORY_PILLS: { id: CategoryPill; label: string }[] = [
  { id: 'all', label: 'All Jobs' },
  { id: 'applied', label: 'Applied' },
  { id: 'screening', label: 'Screening' },
  { id: 'interview', label: 'Interview' },
  { id: 'offer', label: 'Offered' },
  { id: 'rejected', label: 'Rejected' },
];

export const JobsPage: React.FC<JobsPageProps> = ({ applications, onViewDetails }) => {
  const [searchBy, setSearchBy] = useState<'company' | 'role'>('company');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'desc' | 'asc'>('desc');
  const [activeCategory, setActiveCategory] = useState<CategoryPill>('all');

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return applications
      .filter((app) => {
        if (activeCategory !== 'all' && app.status !== activeCategory) {
          return false;
        }

        if (query) {
          const target = searchBy === 'company' ? app.company : app.role;
          if (!target.toLowerCase().includes(query)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        const timeA = new Date(a.appliedDate || a.createdAt).getTime();
        const timeB = new Date(b.appliedDate || b.createdAt).getTime();
        return sortBy === 'desc' ? timeB - timeA : timeA - timeB;
      });
  }, [applications, searchBy, searchQuery, sortBy, activeCategory]);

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

  const renderStatusBadge = (status: ApplicationStatus) => {
    const styles: Record<ApplicationStatus, { bg: string; text: string; border: string; dot: string; label: string }> = {
      applied: {
        bg: 'bg-blue-500/10',
        text: 'text-blue-400',
        border: 'border-blue-500/25',
        dot: 'bg-blue-400',
        label: 'Applied',
      },
      screening: {
        bg: 'bg-amber-500/10',
        text: 'text-amber-400',
        border: 'border-amber-500/25',
        dot: 'bg-amber-400',
        label: 'Screening',
      },
      interview: {
        bg: 'bg-purple-500/10',
        text: 'text-purple-400',
        border: 'border-purple-500/25',
        dot: 'bg-purple-400',
        label: 'Interview',
      },
      offer: {
        bg: 'bg-emerald-500/10',
        text: 'text-emerald-400',
        border: 'border-emerald-500/25',
        dot: 'bg-emerald-400',
        label: 'Offer',
      },
      rejected: {
        bg: 'bg-red-500/10',
        text: 'text-red-400',
        border: 'border-red-500/25',
        dot: 'bg-red-400',
        label: 'Rejected',
      },
    };

    const s = styles[status];
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border whitespace-nowrap ${s.bg} ${s.text} ${s.border}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
        <span>{s.label}</span>
      </span>
    );
  };

  return (
    <div className="bg-[#121216] text-zinc-100 rounded-2xl border border-zinc-800/80 shadow-sm p-4 sm:p-6 md:p-8 space-y-5">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100">Jobs</h1>
          <p className="text-xs font-medium text-emerald-400 mt-0.5">
            {filteredJobs.length} {filteredJobs.length === 1 ? 'Job' : 'Jobs'} Listed
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex items-center w-full md:w-[400px] h-10 rounded-full border border-zinc-800 bg-zinc-900/70 pl-3 pr-1 gap-2">
          <div className="relative flex items-center shrink-0">
            <select
              value={searchBy}
              onChange={(e) => setSearchBy(e.target.value as 'company' | 'role')}
              className="appearance-none bg-transparent pr-5 py-1 text-xs font-medium text-zinc-300 focus:outline-none cursor-pointer"
            >
              <option value="company" className="bg-zinc-900">Company Name</option>
              <option value="role" className="bg-zinc-900">Role Title</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-500 pointer-events-none absolute right-0" />
          </div>

          <div className="w-px h-5 bg-zinc-800" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search here..."
            className="flex-1 min-w-0 bg-transparent text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />

          <button
            type="button"
            aria-label="Search jobs"
            className="h-8 w-10 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 flex items-center justify-center shrink-0 transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Filter Row 1: Sort Dropdown */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'desc' | 'asc')}
            className="appearance-none h-8 pl-3 pr-7 rounded-lg border border-emerald-500/50 bg-emerald-500/10 text-emerald-400 text-xs font-medium focus:outline-none cursor-pointer"
          >
            <option value="desc" className="bg-zinc-900 text-zinc-100">Applied Date (Desc)</option>
            <option value="asc" className="bg-zinc-900 text-zinc-100">Applied Date (Asc)</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-emerald-400 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Filter Row 2: Status Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORY_PILLS.map((pill) => {
          const isActive = activeCategory === pill.id;
          return (
            <button
              key={pill.id}
              type="button"
              onClick={() => setActiveCategory(pill.id)}
              className={`h-7 px-3 rounded-full text-xs font-medium border transition-colors ${
                isActive
                  ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-400'
                  : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700'
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {/* Jobs Table */}
      <div className="overflow-x-auto -mx-2 px-2">
        <table className="w-full min-w-[640px] text-left border-collapse">
          <thead>
            <tr className="bg-zinc-900/70 border-y border-zinc-800/80 text-[11px] font-semibold text-zinc-400">
              <th className="py-3 pl-4 pr-3">Title</th>
              <th className="py-3 px-3">Role</th>
              <th className="py-3 px-3">Link</th>
              <th className="py-3 px-3">Applied On</th>
              <th className="py-3 pl-3 pr-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 text-xs">
            {filteredJobs.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-zinc-500">
                  No jobs match your current filters.
                </td>
              </tr>
            ) : (
              filteredJobs.map((job) => (
                <tr
                  key={job.id}
                  className="hover:bg-zinc-900/50 transition-colors align-middle"
                >
                  <td className="py-3.5 pl-4 pr-3">
                    <button
                      type="button"
                      onClick={() => onViewDetails?.(job)}
                      className="font-semibold text-zinc-100 hover:text-emerald-400 transition-colors text-left cursor-pointer"
                    >
                      {job.company}
                    </button>
                  </td>
                  <td className="py-3.5 px-3 text-zinc-300 max-w-[240px] truncate">
                    {job.role || '—'}
                  </td>
                  <td className="py-3.5 px-3">
                    {job.jobUrl ? (
                      <a
                        href={job.jobUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-zinc-300 hover:text-emerald-400 hover:bg-zinc-800 transition-colors text-[11px]"
                        title="Open job posting"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Open</span>
                      </a>
                    ) : (
                      <span className="text-zinc-600">—</span>
                    )}
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap font-medium text-zinc-200">
                    {formatDate(job.appliedDate)}
                  </td>
                  <td className="py-3.5 pl-3 pr-4">{renderStatusBadge(job.status)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
