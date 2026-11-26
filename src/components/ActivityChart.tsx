'use client';

import React from 'react';
import { Application } from '@/types';
import { BarChart3, PieChart, Layers } from 'lucide-react';

interface ActivityChartProps {
  applications: Application[];
}

export const ActivityChart: React.FC<ActivityChartProps> = ({ applications }) => {
  // Generate last 14 days buckets
  const days: { label: string; dateStr: string; count: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const month = d.toLocaleString('en-US', { month: 'short' });
    const day = d.getDate();
    const count = applications.filter(
      (app) => app.appliedDate && app.appliedDate.startsWith(dateStr)
    ).length;
    days.push({
      label: `${month} ${day}`,
      dateStr,
      count,
    });
  }

  const maxCount = Math.max(...days.map((d) => d.count), 4);

  // Status breakdown
  const total = applications.length || 1;
  const appliedCount = applications.filter((app) => app.status === 'applied').length;
  const screeningCount = applications.filter((app) => app.status === 'screening').length;
  const interviewCount = applications.filter((app) => app.status === 'interview').length;
  const offerCount = applications.filter((app) => app.status === 'offer').length;
  const rejectedCount = applications.filter((app) => app.status === 'rejected').length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Activity Bar Chart (SpeedyApply Style) */}
      <div className="lg:col-span-2 bg-[#101726] border border-[#1f2b42] rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-semibold text-white">Application Velocity</h3>
          </div>
          <span className="text-xs text-slate-400">Past 14 Days</span>
        </div>

        {/* Visual Bar representation */}
        <div className="h-40 flex items-end justify-between gap-1.5 sm:gap-2 pt-6 pb-2 px-1 border-b border-[#1f2b42]">
          {days.map((d, idx) => {
            const heightPercent = d.count > 0 ? Math.max((d.count / maxCount) * 100, 18) : 4;
            return (
              <div key={idx} className="flex-1 flex flex-col items-center group relative">
                {/* Tooltip */}
                <div className="absolute -top-8 bg-[#1e293b] text-white text-[10px] font-semibold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg border border-[#334155] z-10">
                  {d.label}: {d.count} job{d.count === 1 ? '' : 's'}
                </div>

                <div className="w-full flex justify-center">
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className={`w-full max-w-[28px] rounded-t-md transition-all ${
                      d.count > 0
                        ? 'bg-gradient-to-t from-indigo-600 to-indigo-400 shadow-sm shadow-indigo-500/20 group-hover:from-indigo-500 group-hover:to-indigo-300'
                        : 'bg-[#182236] group-hover:bg-[#202c44]'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2 px-1">
          <span>{days[0]?.label}</span>
          <span>{days[Math.floor(days.length / 2)]?.label}</span>
          <span>Today</span>
        </div>
      </div>

      {/* Pipeline Distribution (Patheo Style) */}
      <div className="bg-[#101726] border border-[#1f2b42] rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-semibold text-white">Pipeline Breakdown</h3>
            </div>
            <span className="text-xs text-slate-400">{applications.length} submitted</span>
          </div>

          {/* Segmented progress bar */}
          <div className="w-full h-3 rounded-full bg-[#182236] overflow-hidden flex mb-4">
            <div
              style={{ width: `${(appliedCount / total) * 100}%` }}
              title={`Applied: ${appliedCount}`}
              className="bg-blue-500 h-full"
            />
            <div
              style={{ width: `${(screeningCount / total) * 100}%` }}
              title={`Screening: ${screeningCount}`}
              className="bg-cyan-400 h-full"
            />
            <div
              style={{ width: `${(interviewCount / total) * 100}%` }}
              title={`Interview: ${interviewCount}`}
              className="bg-amber-400 h-full"
            />
            <div
              style={{ width: `${(offerCount / total) * 100}%` }}
              title={`Offer: ${offerCount}`}
              className="bg-emerald-400 h-full"
            />
            <div
              style={{ width: `${(rejectedCount / total) * 100}%` }}
              title={`Rejected: ${rejectedCount}`}
              className="bg-rose-500 h-full"
            />
          </div>

          {/* Stages list */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                Applied
              </span>
              <span className="font-semibold text-white">{appliedCount}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                Screening / Assessment
              </span>
              <span className="font-semibold text-white">{screeningCount}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                Interview Rounds
              </span>
              <span className="font-semibold text-white">{interviewCount}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                Offers
              </span>
              <span className="font-semibold text-emerald-400">{offerCount}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                Rejected / Closed
              </span>
              <span className="font-semibold text-slate-400">{rejectedCount}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#1f2b42] flex items-center justify-between text-[11px] text-slate-400">
          <span>Active in play</span>
          <span className="text-white font-medium">
            {appliedCount + screeningCount + interviewCount} of {applications.length}
          </span>
        </div>
      </div>
    </div>
  );
};
