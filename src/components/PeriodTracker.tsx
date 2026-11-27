'use client';

import React from 'react';
import { Application } from '@/types';
import { Clock, Calendar, CalendarDays, Briefcase } from 'lucide-react';

interface PeriodTrackerProps {
  applications: Application[];
}

export const PeriodTracker: React.FC<PeriodTrackerProps> = ({ applications }) => {
  const now = new Date();

  // 1. Applications Today (same YYYY-MM-DD)
  const todayStr = now.toISOString().split('T')[0];
  const todayCount = applications.filter((app) =>
    app.appliedDate?.startsWith(todayStr)
  ).length;

  // 2. Applications This Whole Week (Monday to current Sunday)
  const dayOfWeek = (now.getDay() + 6) % 7; // 0 = Monday, 6 = Sunday
  const monday = new Date(now);
  monday.setDate(now.getDate() - dayOfWeek);
  monday.setHours(0, 0, 0, 0);
  const mondayStr = monday.toISOString().split('T')[0];

  const weekCount = applications.filter((app) => {
    if (!app.appliedDate) return false;
    return app.appliedDate >= mondayStr && app.appliedDate <= todayStr;
  }).length;

  // 3. Applications This Whole Month (1st of current month to today)
  const currentYear = now.getFullYear();
  const currentMonth = String(now.getMonth() + 1).padStart(2, '0');
  const monthStartStr = `${currentYear}-${currentMonth}-01`;

  const monthCount = applications.filter((app) => {
    if (!app.appliedDate) return false;
    return app.appliedDate >= monthStartStr;
  }).length;

  // 4. Total Applications
  const totalCount = applications.length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
      {/* Today */}
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl p-4 flex flex-col justify-between hover:border-[#2f323d] transition-all">
        <div className="flex items-center justify-between text-[#8a8d98] text-xs font-medium mb-1">
          <span>Today</span>
          <Clock className="w-4 h-4 text-[#e5a83b]" />
        </div>
        <div className="text-3xl font-extrabold text-white tracking-tight my-1">
          {todayCount}
        </div>
        <div className="text-[11px] text-[#6c707e]">
          {todayCount === 1 ? '1 application sent' : `${todayCount} applications sent`}
        </div>
      </div>

      {/* Whole Week */}
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl p-4 flex flex-col justify-between hover:border-[#2f323d] transition-all">
        <div className="flex items-center justify-between text-[#8a8d98] text-xs font-medium mb-1">
          <span>Whole Week</span>
          <Calendar className="w-4 h-4 text-[#e5a83b]" />
        </div>
        <div className="text-3xl font-extrabold text-[#e5a83b] tracking-tight my-1">
          {weekCount}
        </div>
        <div className="text-[11px] text-[#6c707e]">
          Monday to Sunday
        </div>
      </div>

      {/* Whole Month */}
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl p-4 flex flex-col justify-between hover:border-[#2f323d] transition-all">
        <div className="flex items-center justify-between text-[#8a8d98] text-xs font-medium mb-1">
          <span>Whole Month</span>
          <CalendarDays className="w-4 h-4 text-[#e5a83b]" />
        </div>
        <div className="text-3xl font-extrabold text-white tracking-tight my-1">
          {monthCount}
        </div>
        <div className="text-[11px] text-[#6c707e]">
          {now.toLocaleString('default', { month: 'long' })} cycle
        </div>
      </div>

      {/* Total All Time */}
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl p-4 flex flex-col justify-between hover:border-[#2f323d] transition-all">
        <div className="flex items-center justify-between text-[#8a8d98] text-xs font-medium mb-1">
          <span>Total Applications</span>
          <Briefcase className="w-4 h-4 text-[#e5a83b]" />
        </div>
        <div className="text-3xl font-extrabold text-white tracking-tight my-1">
          {totalCount}
        </div>
        <div className="text-[11px] text-[#6c707e]">
          All-time tracked
        </div>
      </div>
    </div>
  );
};
