'use client';

import React from 'react';
import { Application } from '@/types';

interface PipelineCardProps {
  applications: Application[];
}

export const PipelineCard: React.FC<PipelineCardProps> = ({ applications }) => {
  const total = applications.length || 1;

  const appliedCount = applications.filter((a) => a.status === 'applied').length;
  const screeningCount = applications.filter((a) => a.status === 'screening').length;
  const interviewCount = applications.filter((a) => a.status === 'interview').length;
  const offerCount = applications.filter((a) => a.status === 'offer').length;
  const rejectedCount = applications.filter((a) => a.status === 'rejected').length;

  const stillInPlayCount = appliedCount + screeningCount + interviewCount;

  // Percentage calculations
  const playPercent = ((stillInPlayCount / total) * 100).toFixed(1);
  const screeningPercent = ((screeningCount / total) * 100).toFixed(1);
  const interviewPercent = ((interviewCount / total) * 100).toFixed(1);
  const offerPercent = ((offerCount / total) * 100).toFixed(1);
  const rejectedPercent = ((rejectedCount / total) * 100).toFixed(1);

  // Response & Conversion rates
  const respondedCount = screeningCount + interviewCount + offerCount;
  const responseRate = applications.length > 0
    ? ((respondedCount / applications.length) * 100).toFixed(2)
    : '0.00';

  const interviewRate = applications.length > 0
    ? ((interviewCount / applications.length) * 100).toFixed(2)
    : '0.00';

  const offerRate = (interviewCount + offerCount) > 0
    ? ((offerCount / (interviewCount + offerCount)) * 100).toFixed(0)
    : '0';

  const stages = [
    {
      label: 'STILL IN PLAY',
      count: stillInPlayCount,
      percent: playPercent,
      color: 'bg-[#5b8def]',
      tagBg: 'bg-[#5b8def]/10 text-[#7ca8ff]',
    },
    {
      label: 'SCREENING',
      count: screeningCount,
      percent: screeningPercent,
      color: 'bg-[#a377f2]',
      tagBg: 'bg-[#a377f2]/10 text-[#be9eff]',
    },
    {
      label: 'INTERVIEW',
      count: interviewCount,
      percent: interviewPercent,
      color: 'bg-[#e5a83b]',
      tagBg: 'bg-[#e5a83b]/10 text-[#e5a83b]',
    },
    {
      label: 'OFFER',
      count: offerCount,
      percent: offerPercent,
      color: 'bg-[#3eb370]',
      tagBg: 'bg-[#3eb370]/10 text-[#54cf88]',
    },
    {
      label: 'REJECTED',
      count: rejectedCount,
      percent: rejectedPercent,
      color: 'bg-[#e05252]',
      tagBg: 'bg-[#e05252]/10 text-[#e56b6b]',
    },
  ];

  return (
    <div className="bg-[#16171c] border border-[#202229] rounded-2xl p-5 flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-white tracking-tight">
              Pipeline Breakdown
            </h3>
            <p className="text-[11px] text-[#6c707e]">
              {applications.length} applications submitted
            </p>
          </div>
          <span className="text-[#6c707e] text-xs">•••</span>
        </div>

        {/* Breakdown Rows */}
        <div className="space-y-3 mb-6">
          {stages.map((st) => (
            <div key={st.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[9px] font-bold tracking-wider px-2 py-0.5 rounded ${st.tagBg}`}
                  >
                    {st.label}
                  </span>
                  <span className="font-bold text-white text-xs">{st.count}</span>
                </div>
                <span className="text-[11px] text-[#8a8d98] font-mono">
                  {st.percent}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1.5 bg-[#1e2027] rounded-full overflow-hidden">
                <div
                  style={{ width: `${Math.min(Number(st.percent), 100)}%` }}
                  className={`h-full rounded-full transition-all duration-500 ${st.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 3 Metrics (Matching screenshot) */}
      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#202229] text-left">
        <div>
          <div className="text-[9px] uppercase tracking-wider text-[#6c707e] font-semibold">
            Response Rate
          </div>
          <div className="text-base font-extrabold text-white mt-0.5">
            {responseRate}%
          </div>
          <div className="text-[10px] text-[#555866] truncate">
            {respondedCount} of {applications.length} got a call
          </div>
        </div>

        <div>
          <div className="text-[9px] uppercase tracking-wider text-[#6c707e] font-semibold">
            Interview Rate
          </div>
          <div className="text-base font-extrabold text-white mt-0.5">
            {interviewRate}%
          </div>
          <div className="text-[10px] text-[#555866] truncate">
            {interviewCount} of {applications.length} applied
          </div>
        </div>

        <div>
          <div className="text-[9px] uppercase tracking-wider text-[#6c707e] font-semibold">
            Offer Rate
          </div>
          <div className="text-base font-extrabold text-[#e5a83b] mt-0.5">
            {offerRate}%
          </div>
          <div className="text-[10px] text-[#555866] truncate">
            {offerCount} of {interviewCount + offerCount || 1} interviewed
          </div>
        </div>
      </div>
    </div>
  );
};
