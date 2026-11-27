'use client';

import React, { useState } from 'react';
import { Application } from '@/types';
import { VelocityCard } from './VelocityCard';
import { BarChart2 } from 'lucide-react';

interface ActivityPageProps {
  applications: Application[];
  onViewDetails: (app: Application) => void;
}

export const ActivityPage: React.FC<ActivityPageProps> = ({
  applications,
  onViewDetails,
}) => {
  const [selectedRange, setSelectedRange] = useState<'7days' | '30days' | 'custom'>('7days');

  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];
  const defaultStart = new Date(now);
  defaultStart.setDate(defaultStart.getDate() - 7);

  const [startDate, setStartDate] = useState<string>(defaultStart.toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState<string>(todayStr);

  // Filter applications based on selected range or custom date range
  const cutoffDays = selectedRange === '7days' ? 7 : 30;
  const cutoffDate = new Date(now);
  cutoffDate.setDate(cutoffDate.getDate() - cutoffDays);
  const cutoffStr = cutoffDate.toISOString().split('T')[0];

  const recentApps = applications.filter((app) => {
    if (!app.appliedDate) return false;
    if (selectedRange === 'custom') {
      const afterStart = !startDate || app.appliedDate >= startDate;
      const beforeEnd = !endDate || app.appliedDate <= endDate;
      return afterStart && beforeEnd;
    }
    return app.appliedDate >= cutoffStr;
  });

  const rangeDays =
    selectedRange === 'custom' && startDate && endDate
      ? Math.max(
          1,
          Math.ceil(
            (new Date(endDate).getTime() - new Date(startDate).getTime()) /
              (1000 * 60 * 60 * 24)
          ) + 1
        )
      : cutoffDays;

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="bg-[#121216] border border-zinc-800/80 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-zinc-300" />
            <h2 className="text-sm font-semibold text-zinc-100 tracking-tight">
              Applications Activity & Trends
            </h2>
          </div>
          <p className="text-xs text-zinc-400 mt-0.5">
            Track your application velocity across days, weeks, and custom date ranges.
          </p>
        </div>

        {/* Range Selector */}
        <div className="flex items-center gap-1 bg-[#09090b] p-1 rounded-lg border border-zinc-800">
          <button
            onClick={() => setSelectedRange('7days')}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
              selectedRange === '7days'
                ? 'bg-zinc-100 text-zinc-950 font-semibold'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            Past 7 Days
          </button>
          <button
            onClick={() => setSelectedRange('30days')}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
              selectedRange === '30days'
                ? 'bg-zinc-100 text-zinc-950 font-semibold'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            Past 30 Days
          </button>
          <button
            onClick={() => setSelectedRange('custom')}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
              selectedRange === 'custom'
                ? 'bg-zinc-100 text-zinc-950 font-semibold'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            Custom Range
          </button>
        </div>
      </div>

      {/* Main Weekly Activity Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <VelocityCard applications={applications} />
        </div>

        {/* Summary Card (Consistency Score removed) */}
        <div className="bg-[#121216] border border-zinc-800/80 rounded-xl p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-zinc-100 mb-0.5">Activity Overview</h3>
            <p className="text-[11px] text-zinc-500 mb-3">
              {selectedRange === 'custom'
                ? `${startDate} to ${endDate}`
                : selectedRange === '7days'
                ? 'Past 7 days'
                : 'Past 30 days'}
            </p>

            <div className="space-y-3">
              <div className="p-3 bg-[#09090b] rounded-lg border border-zinc-800/80">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  Applications in Range
                </div>
                <div className="text-2xl font-semibold text-zinc-100 mt-0.5 tabular-nums">
                  {recentApps.length}
                </div>
              </div>

              <div className="p-3 bg-[#09090b] rounded-lg border border-zinc-800/80">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  Daily Average
                </div>
                <div className="text-2xl font-semibold text-zinc-100 mt-0.5 tabular-nums">
                  {(recentApps.length / rangeDays).toFixed(1)} / day
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Applications Submitted in this Period with Date Range Picker */}
      <div className="bg-[#121216] border border-zinc-800/80 rounded-xl p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <h3 className="text-sm font-semibold text-zinc-100">
            Applications Submitted in this Period ({recentApps.length})
          </h3>

          {/* Date Range Inputs */}
          <div className="flex items-center gap-2 text-xs">
            <input
              type="date"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                setSelectedRange('custom');
              }}
              className="px-2.5 py-1 bg-[#09090b] border border-zinc-800 rounded-lg text-zinc-200 text-xs outline-none focus:border-zinc-600"
            />
            <span className="text-zinc-500">to</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                setSelectedRange('custom');
              }}
              className="px-2.5 py-1 bg-[#09090b] border border-zinc-800 rounded-lg text-zinc-200 text-xs outline-none focus:border-zinc-600"
            />
          </div>
        </div>

        {recentApps.length === 0 ? (
          <div className="text-xs text-zinc-500 py-6 text-center">
            No applications logged in this date range.
          </div>
        ) : (
          <div className="divide-y divide-zinc-800/60">
            {recentApps.map((app) => (
              <div
                key={app.id}
                onClick={() => onViewDetails(app)}
                className="py-2.5 flex items-center justify-between hover:bg-zinc-900/50 px-2 rounded-lg cursor-pointer transition-colors"
              >
                <div>
                  <div className="text-xs font-semibold text-zinc-100">
                    {app.company}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-0.5">
                    Applied on {app.appliedDate} • {app.jobType}
                  </div>
                </div>

                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-zinc-800 text-zinc-200 border border-zinc-700">
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
