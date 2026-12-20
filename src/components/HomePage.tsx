'use client';

import React, { useMemo } from 'react';
import {
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  FileText,
  LayoutGrid,
  Plus,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Application, ApplicationStatus, UserProfile } from '@/types';
import { NavTab } from '@/components/TopHeader';

interface HomePageProps {
  applications: Application[];
  userProfile: UserProfile;
  onNavigate: (tab: NavTab) => void;
  onOpenAddModal: () => void;
  onViewDetails: (app: Application) => void;
}

const STATUS_META: Record<
  ApplicationStatus,
  { label: string; color: string; bar: string }
> = {
  applied: {
    label: 'Applied',
    color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    bar: 'bg-blue-500',
  },
  screening: {
    label: 'Screening',
    color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    bar: 'bg-amber-500',
  },
  interview: {
    label: 'Interview',
    color: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    bar: 'bg-purple-500',
  },
  offer: {
    label: 'Offer',
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    bar: 'bg-emerald-500',
  },
  rejected: {
    label: 'Rejected',
    color: 'text-red-400 bg-red-500/10 border-red-500/20',
    bar: 'bg-red-500',
  },
};

export const HomePage: React.FC<HomePageProps> = ({
  applications,
  userProfile,
  onNavigate,
  onOpenAddModal,
  onViewDetails,
}) => {
  const firstName = userProfile.fullName?.split(' ')[0] || 'there';

  const stats = useMemo(() => {
    const counts: Record<ApplicationStatus, number> = {
      applied: 0,
      screening: 0,
      interview: 0,
      offer: 0,
      rejected: 0,
    };
    for (const app of applications) {
      if (counts[app.status] !== undefined) counts[app.status] += 1;
    }
    const active = counts.applied + counts.screening + counts.interview;
    return {
      total: applications.length,
      active,
      counts,
    };
  }, [applications]);

  const recentApps = useMemo(() => {
    return [...applications]
      .sort(
        (a, b) =>
          new Date(b.appliedDate || b.createdAt).getTime() -
          new Date(a.appliedDate || a.createdAt).getTime()
      )
      .slice(0, 5);
  }, [applications]);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
    });
  };

  return (
    <div className="space-y-6">
      {/* Greeting Header */}
      <div className="rounded-2xl border border-zinc-800/80 bg-[#121216] p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-zinc-400">Home Dashboard</p>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-100 mt-1">
            Welcome back, {firstName}
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Here is a quick snapshot of your job search progress.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => onNavigate('jobs')}
            className="h-9 px-4 rounded-full border border-zinc-700 bg-zinc-900/70 hover:bg-zinc-800 text-zinc-100 text-xs font-medium transition-colors"
          >
            View Jobs
          </button>
          <button
            onClick={onOpenAddModal}
            className="h-9 px-4 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Log Application</span>
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-zinc-800/80 bg-[#121216] p-5">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span>Total Applied</span>
            <Briefcase className="w-4 h-4" />
          </div>
          <div className="text-3xl font-bold text-zinc-100 mt-3">{stats.total}</div>
          <div className="text-[11px] text-zinc-500 mt-1">All tracked roles</div>
        </div>

        <div className="rounded-2xl border border-zinc-800/80 bg-[#121216] p-5">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span>Active Pipeline</span>
            <TrendingUp className="w-4 h-4" />
          </div>
          <div className="text-3xl font-bold text-zinc-100 mt-3">{stats.active}</div>
          <div className="text-[11px] text-zinc-500 mt-1">Applied, screening & interview</div>
        </div>

        <div className="rounded-2xl border border-zinc-800/80 bg-[#121216] p-5">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span>Interviews</span>
            <Calendar className="w-4 h-4" />
          </div>
          <div className="text-3xl font-bold text-zinc-100 mt-3">{stats.counts.interview}</div>
          <div className="text-[11px] text-zinc-500 mt-1">In interview stage</div>
        </div>

        <div className="rounded-2xl border border-zinc-800/80 bg-[#121216] p-5">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span>Offers</span>
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="text-3xl font-bold text-zinc-100 mt-3">{stats.counts.offer}</div>
          <div className="text-[11px] text-zinc-500 mt-1">Offers received</div>
        </div>
      </div>

      {/* Main Grid: Recent Applications + Pipeline Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Applications */}
        <div className="lg:col-span-2 rounded-2xl border border-zinc-800/80 bg-[#121216] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-zinc-100">Recent Applications</h2>
            <button
              onClick={() => onNavigate('tracker')}
              className="text-xs font-medium text-zinc-400 hover:text-zinc-100 inline-flex items-center gap-1 transition-colors"
            >
              <span>Open tracker</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentApps.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-zinc-800 rounded-xl">
              <p className="text-sm text-zinc-400">No applications logged yet.</p>
              <button
                onClick={onOpenAddModal}
                className="mt-3 h-8 px-4 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log your first application</span>
              </button>
            </div>
          ) : (
            <div className="divide-y divide-zinc-800/70">
              {recentApps.map((app) => {
                const meta = STATUS_META[app.status];
                return (
                  <button
                    key={app.id}
                    onClick={() => onViewDetails(app)}
                    className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-zinc-900/50 rounded-lg px-2 -mx-2 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-zinc-100 truncate">
                        {app.company}
                      </div>
                      <div className="text-xs text-zinc-400 truncate">{app.role}</div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline text-xs text-zinc-500">
                        {formatDate(app.appliedDate)}
                      </span>
                      <span
                        className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${meta.color}`}
                      >
                        {meta.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Pipeline Breakdown */}
        <div className="rounded-2xl border border-zinc-800/80 bg-[#121216] p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-zinc-100 mb-4">Pipeline Breakdown</h2>
            <div className="space-y-3.5">
              {(Object.keys(STATUS_META) as ApplicationStatus[]).map((status) => {
                const meta = STATUS_META[status];
                const count = stats.counts[status];
                const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                return (
                  <div key={status} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-300">{meta.label}</span>
                      <span className="text-zinc-400">
                        {count} <span className="text-zinc-600">({pct}%)</span>
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${meta.bar} transition-all duration-300`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => onNavigate('tracker')}
            className="mt-6 w-full h-9 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-200 text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Open job tracker</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => onNavigate('tracker')}
          className="rounded-2xl border border-zinc-800/80 bg-[#121216] hover:bg-zinc-900/70 p-4 text-left transition-colors flex items-center gap-3.5"
        >
          <div className="w-9 h-9 rounded-xl bg-zinc-800/80 flex items-center justify-center text-zinc-100 shrink-0">
            <LayoutGrid className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-medium text-zinc-100">Job Tracker</div>
            <div className="text-xs text-zinc-400">Update stages & filter roles</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('resumes')}
          className="rounded-2xl border border-zinc-800/80 bg-[#121216] hover:bg-zinc-900/70 p-4 text-left transition-colors flex items-center gap-3.5"
        >
          <div className="w-9 h-9 rounded-xl bg-zinc-800/80 flex items-center justify-center text-zinc-100 shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-medium text-zinc-100">Resume Vault</div>
            <div className="text-xs text-zinc-400">Manage tailored CV versions</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('cover-letter')}
          className="rounded-2xl border border-zinc-800/80 bg-[#121216] hover:bg-zinc-900/70 p-4 text-left transition-colors flex items-center gap-3.5"
        >
          <div className="w-9 h-9 rounded-xl bg-zinc-800/80 flex items-center justify-center text-zinc-100 shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-medium text-zinc-100">Cover Letter Studio</div>
            <div className="text-xs text-zinc-400">Draft & export PDF letters</div>
          </div>
        </button>
      </div>
    </div>
  );
};
