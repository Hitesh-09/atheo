'use client';

import React from 'react';
import { Application } from '@/types';
import {
  TrendingUp,
  Clock,
  Briefcase,
  Users,
  Award,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

interface StatsCardsProps {
  applications: Application[];
}

export const StatsCards: React.FC<StatsCardsProps> = ({ applications }) => {
  // Today's applications
  const todayStr = new Date().toISOString().split('T')[0];
  const todayCount = applications.filter(
    (app) => app.appliedDate && app.appliedDate.startsWith(todayStr)
  ).length;

  // Last 30 days
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const thirtyDaysStr = thirtyDaysAgo.toISOString().split('T')[0];

  const monthlyCount = applications.filter(
    (app) => app.appliedDate && app.appliedDate >= thirtyDaysStr
  ).length;

  // Status counts
  const appliedCount = applications.filter((app) => app.status === 'applied').length;
  const screeningCount = applications.filter((app) => app.status === 'screening').length;
  const interviewCount = applications.filter((app) => app.status === 'interview').length;
  const offerCount = applications.filter((app) => app.status === 'offer').length;
  const rejectedCount = applications.filter((app) => app.status === 'rejected').length;

  // Active in play (screening + interview)
  const inPlayCount = screeningCount + interviewCount;

  // Rates
  const nonPendingCount = screeningCount + interviewCount + offerCount + rejectedCount;
  const responseRate = applications.length > 0
    ? Math.round(((screeningCount + interviewCount + offerCount) / applications.length) * 100)
    : 0;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {/* Today's Applications */}
      <div className="bg-[#101726] border border-[#1f2b42] rounded-2xl p-4 transition-all hover:border-[#2d3f60]">
        <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
          <span>Today</span>
          <Clock className="w-3.5 h-3.5 text-indigo-400" />
        </div>
        <div className="text-2xl font-bold text-white tracking-tight">
          {todayCount}
        </div>
        <div className="text-[11px] text-slate-500 mt-1">Logged today</div>
      </div>

      {/* Monthly Applications */}
      <div className="bg-[#101726] border border-[#1f2b42] rounded-2xl p-4 transition-all hover:border-[#2d3f60]">
        <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
          <span>Last 30 Days</span>
          <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
        </div>
        <div className="text-2xl font-bold text-blue-400 tracking-tight">
          {monthlyCount}
        </div>
        <div className="text-[11px] text-slate-500 mt-1">Recent submissions</div>
      </div>

      {/* Active in Pipeline */}
      <div className="bg-[#101726] border border-[#1f2b42] rounded-2xl p-4 transition-all hover:border-[#2d3f60]">
        <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
          <span>In Pipeline</span>
          <Users className="w-3.5 h-3.5 text-amber-400" />
        </div>
        <div className="text-2xl font-bold text-amber-400 tracking-tight">
          {inPlayCount}
        </div>
        <div className="text-[11px] text-slate-500 mt-1">
          {screeningCount} screening, {interviewCount} interview
        </div>
      </div>

      {/* Offers Received */}
      <div className="bg-[#101726] border border-[#1f2b42] rounded-2xl p-4 transition-all hover:border-[#2d3f60]">
        <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
          <span>Offers</span>
          <Award className="w-3.5 h-3.5 text-emerald-400" />
        </div>
        <div className="text-2xl font-bold text-emerald-400 tracking-tight">
          {offerCount}
        </div>
        <div className="text-[11px] text-slate-500 mt-1">
          {offerCount > 0 ? 'Congratulations!' : 'Goal in sight'}
        </div>
      </div>

      {/* Total Applications */}
      <div className="bg-[#101726] border border-[#1f2b42] rounded-2xl p-4 transition-all hover:border-[#2d3f60]">
        <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
          <span>Total</span>
          <Briefcase className="w-3.5 h-3.5 text-purple-400" />
        </div>
        <div className="text-2xl font-bold text-white tracking-tight">
          {applications.length}
        </div>
        <div className="text-[11px] text-slate-500 mt-1">All tracked jobs</div>
      </div>

      {/* Response Rate */}
      <div className="bg-[#101726] border border-[#1f2b42] rounded-2xl p-4 transition-all hover:border-[#2d3f60]">
        <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
          <span>Response Rate</span>
          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
        </div>
        <div className="text-2xl font-bold text-cyan-400 tracking-tight">
          {responseRate}%
        </div>
        <div className="text-[11px] text-slate-500 mt-1">Positive response</div>
      </div>
    </div>
  );
};
