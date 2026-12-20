'use client';

import React from 'react';
import {
  ArrowRight,
  BarChart3,
  FileText,
  LayoutGrid,
  Plus,
  Sparkles,
} from 'lucide-react';
import { NavTab } from '@/components/TopHeader';

interface AtheoOverviewPageProps {
  onNavigate: (tab: NavTab) => void;
  onOpenAddModal: () => void;
}

export const AtheoOverviewPage: React.FC<AtheoOverviewPageProps> = ({
  onNavigate,
  onOpenAddModal,
}) => {
  return (
    <div className="space-y-8 py-4">
      {/* Hero Section */}
      <section className="rounded-3xl border border-zinc-800/80 bg-[#121216] px-6 py-14 md:px-12 md:py-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-300 text-[11px] font-medium mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Your personal job search command center</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-100 max-w-2xl mx-auto leading-tight">
          Track every application. Land the right role.
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mt-4 leading-relaxed">
          Atheo keeps your job pipeline, tailored resumes, cover letters, and weekly
          application activity in one calm, focused workspace.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onNavigate('tracker')}
            className="h-10 px-6 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <span>Go to Tracker</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onOpenAddModal}
            className="h-10 px-6 rounded-full border border-zinc-700 bg-zinc-900/70 hover:bg-zinc-800 text-zinc-100 text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log an Application</span>
          </button>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => onNavigate('tracker')}
          className="rounded-2xl border border-zinc-800/80 bg-[#121216] hover:bg-zinc-900/70 p-6 text-left transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-zinc-800/80 flex items-center justify-center text-zinc-100 mb-4">
            <LayoutGrid className="w-5 h-5" />
          </div>
          <h2 className="text-base font-semibold text-zinc-100">Smart Job Tracker</h2>
          <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
            Follow every role from Applied to Offer with instant status filtering and search.
          </p>
        </button>

        <button
          onClick={() => onNavigate('jobs')}
          className="rounded-2xl border border-zinc-800/80 bg-[#121216] hover:bg-zinc-900/70 p-6 text-left transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-zinc-800/80 flex items-center justify-center text-zinc-100 mb-4">
            <BarChart3 className="w-5 h-5" />
          </div>
          <h2 className="text-base font-semibold text-zinc-100">Jobs Directory</h2>
          <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
            Browse, search, and filter all your saved job applications in one clean table.
          </p>
        </button>

        <button
          onClick={() => onNavigate('cover-letter')}
          className="rounded-2xl border border-zinc-800/80 bg-[#121216] hover:bg-zinc-900/70 p-6 text-left transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-zinc-800/80 flex items-center justify-center text-zinc-100 mb-4">
            <FileText className="w-5 h-5" />
          </div>
          <h2 className="text-base font-semibold text-zinc-100">Resumes & Cover Letters</h2>
          <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
            Store resume versions and craft ATS-ready cover letters linked to each application.
          </p>
        </button>
      </section>
    </div>
  );
};
