'use client';

import React, { useState } from 'react';
import { Application } from '@/types';
import { VelocityCard } from './VelocityCard';
import { BarChart2, Calendar, TrendingUp, CheckCircle2, Building, ExternalLink } from 'lucide-react';

interface ActivityPageProps {
  applications: Application[];
  onViewDetails: (app: Application) => void;
}

export const ActivityPage: React.FC<ActivityPageProps> = ({
  applications,
  onViewDetails,
}) => {
  const [selectedRange, setSelectedRange] = useState<'7days' | '30days'>('7days');

  // Filter applications for the recent range
  const now = new Date();
  const cutoffDays = selectedRange === '7days' ? 7 : 30;
  const cutoffDate = new Date(now);
  cutoffDate.setDate(cutoffDate.getDate() - cutoffDays);
  const cutoffStr = cutoffDate.toISOString().split('T')[0];

  const recentApps = applications.filter((app) =>
    app.appliedDate && app.appliedDate >= cutoffStr
  );

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-[#e5a83b]" />
            <h2 className="text-base font-bold text-white tracking-tight">
              Applications Activity & Trends
            </h2>
          </div>
          <p className="text-xs text-[#8a8d98] mt-1">
            Detailed breakdown of how many jobs you applied to across days, weeks, and months.
          </p>
        </div>

        {/* Range Selector */}
        <div className="flex items-center gap-1 bg-[#111216] p-1 rounded-xl border border-[#202229]">
          <button
            onClick={() => setSelectedRange('7days')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedRange === '7days'
                ? 'bg-[#e5a83b] text-[#111216]'
                : 'text-[#8a8d98] hover:text-white'
            }`}
          >
            Past 7 Days
          </button>
          <button
            onClick={() => setSelectedRange('30days')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedRange === '30days'
                ? 'bg-[#e5a83b] text-[#111216]'
                : 'text-[#8a8d98] hover:text-white'
            }`}
          >
            Past 30 Days
          </button>
        </div>
      </div>

      {/* Main Weekly Activity Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <VelocityCard applications={applications} />
        </div>

        {/* Summary Card */}
        <div className="bg-[#16171c] border border-[#202229] rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white mb-1">Activity Overview</h3>
            <p className="text-[11px] text-[#6c707e] mb-4">
              Velocity across {selectedRange === '7days' ? 'the past week' : 'the past month'}
            </p>

            <div className="space-y-3.5">
              <div className="p-3 bg-[#111216] rounded-xl border border-[#202229]">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#6c707e]">
                  Applications in Range
                </div>
                <div className="text-2xl font-extrabold text-[#e5a83b] mt-0.5">
                  {recentApps.length}
                </div>
              </div>

              <div className="p-3 bg-[#111216] rounded-xl border border-[#202229]">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#6c707e]">
                  Daily Average
                </div>
                <div className="text-2xl font-extrabold text-white mt-0.5">
                  {(recentApps.length / cutoffDays).toFixed(1)} / day
                </div>
              </div>

              <div className="p-3 bg-[#111216] rounded-xl border border-[#202229]">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#6c707e]">
                  Consistency Score
                </div>
                <div className="text-2xl font-extrabold text-[#54cf88] mt-0.5">
                  {recentApps.length >= 5 ? 'High (On Track)' : 'Building Momentum'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Applications Submitted in this Period */}
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-3">
          Applications Submitted in this Period ({recentApps.length})
        </h3>

        {recentApps.length === 0 ? (
          <div className="text-xs text-[#6c707e] py-6 text-center">
            No applications logged in this timeframe. Click &quot;+ Log Application&quot; to add one.
          </div>
        ) : (
          <div className="divide-y divide-[#202229]">
            {recentApps.map((app) => (
              <div
                key={app.id}
                onClick={() => onViewDetails(app)}
                className="py-3 flex items-center justify-between hover:bg-[#111216]/50 px-2 rounded-xl cursor-pointer transition-colors"
              >
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <span>{app.company}</span>
                    <span className="text-[10px] font-normal text-[#8a8d98]">
                      — {app.role}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#6c707e] mt-0.5">
                    Applied on {app.appliedDate} • {app.jobType}
                  </div>
                </div>

                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#201d14] text-[#e5a83b] border border-[#3b321c]">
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
