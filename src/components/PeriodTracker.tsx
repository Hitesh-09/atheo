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
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {/* Today */}
      <div className="bg-[#121216] border border-zinc-800/80 rounded-xl p-4 flex flex-col justify-between hover:border-zinc-700 transition-colors">
        <div className="flex items-center justify-between text-zinc-400 text-xs font-medium mb-1">
          <span>Today</span>
          <Clock className="w-3.5 h-3.5 text-zinc-500" />
        </div>
        <div className="text-2xl font-semibold text-zinc-100 tracking-tight my-1 tabular-nums">
          {todayCount}
        </div>
        <div className="text-[11px] text-zinc-500">
          {todayCount === 1 ? '1 application sent' : `${todayCount} applications sent`}
        </div>
      </div>

      {/* Whole Week */}
      <div className="bg-[#121216] border border-zinc-800/80 rounded-xl p-4 flex flex-col justify-between hover:border-zinc-700 transition-colors">
        <div className="flex items-center justify-between text-zinc-400 text-xs font-medium mb-1">
          <span>This Week</span>
          <Calendar className="w-3.5 h-3.5 text-zinc-500" />
        </div>
        <div className="text-2xl font-semibold text-zinc-100 tracking-tight my-1 tabular-nums">
          {weekCount}
        </div>
        <div className="text-[11px] text-zinc-500">
          Monday to Sunday
        </div>
      </div>

      {/* Whole Month */}
      <div className="bg-[#121216] border border-zinc-800/80 rounded-xl p-4 flex flex-col justify-between hover:border-zinc-700 transition-colors">
        <div className="flex items-center justify-between text-zinc-400 text-xs font-medium mb-1">
          <span>This Month</span>
          <CalendarDays className="w-3.5 h-3.5 text-zinc-500" />
        </div>
        <div className="text-2xl font-semibold text-zinc-100 tracking-tight my-1 tabular-nums">
          {monthCount}
        </div>
        <div className="text-[11px] text-zinc-500">
          {now.toLocaleString('default', { month: 'long' })} cycle
        </div>
      </div>

      {/* Total All Time */}
      <div className="bg-[#121216] border border-zinc-800/80 rounded-xl p-4 flex flex-col justify-between hover:border-zinc-700 transition-colors">
        <div className="flex items-center justify-between text-zinc-400 text-xs font-medium mb-1">
          <span>Total Applications</span>
          <Briefcase className="w-3.5 h-3.5 text-zinc-500" />
        </div>
        <div className="text-2xl font-semibold text-zinc-100 tracking-tight my-1 tabular-nums">
          {totalCount}
        </div>
        <div className="text-[11px] text-zinc-500">
          All-time tracked
        </div>
      </div>
    </div>
  );
};
