'use client';

import React, { useState } from 'react';
import { Application, ApplicationStatus } from '@/types';
import { Search, ExternalLink, Trash2 } from 'lucide-react';

interface ApplicationsTableProps {
  applications: Application[];
  onUpdateStatus: (id: string, newStatus: ApplicationStatus) => void;
  onEditApplication: (app: Application) => void;
  onDeleteApplication: (id: string) => void;
  onGenerateCoverLetter: (app: Application) => void;
  onViewDetails: (app: Application) => void;
}

export const ApplicationsTable: React.FC<ApplicationsTableProps> = ({
  applications,
  onUpdateStatus,
  onDeleteApplication,
  onViewDetails,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('all');

  const filteredApps = applications
    .filter((app) => {
      const matchesSearch =
        app.company.toLowerCase().includes(search.toLowerCase()) ||
        (app.role && app.role.toLowerCase().includes(search.toLowerCase())) ||
        (app.location && app.location.toLowerCase().includes(search.toLowerCase()));

      if (!matchesSearch) return false;
      if (filter === 'all') return true;
      return app.status === filter;
    })
    .sort((a, b) => (b.appliedDate || '').localeCompare(a.appliedDate || ''));

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'applied':
        return 'bg-[#151c2c] text-[#7ca8ff] border-[#22314d]';
      case 'screening':
        return 'bg-[#1e172a] text-[#be9eff] border-[#312544]';
      case 'interview':
        return 'bg-[#291f13] text-[#e5a83b] border-[#44331e]';
      case 'offer':
        return 'bg-[#122419] text-[#54cf88] border-[#1d3d29]';
      case 'rejected':
        return 'bg-[#261515] text-[#e56b6b] border-[#3f2222]';
      default:
        return 'bg-[#1a1b22] text-[#8a8d98] border-[#262832]';
    }
  };

  const filterTabs = [
    { id: 'all', label: `All ${applications.length}` },
    {
      id: 'applied',
      label: `Applied ${applications.filter((a) => a.status === 'applied').length}`,
    },
    {
      id: 'screening',
      label: `Screening ${applications.filter((a) => a.status === 'screening').length}`,
    },
    {
      id: 'interview',
      label: `Interview ${applications.filter((a) => a.status === 'interview').length}`,
    },
    {
      id: 'offer',
      label: `Offer ${applications.filter((a) => a.status === 'offer').length}`,
    },
    {
      id: 'rejected',
      label: `Rejected ${applications.filter((a) => a.status === 'rejected').length}`,
    },
  ];

  return (
    <div className="space-y-3">
      {/* Top Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search company or application..."
          className="w-full pl-10 pr-4 py-2 bg-[#121216] border border-zinc-800/80 rounded-xl text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-600 transition-colors"
        />
      </div>

      {/* Filter Pills Row */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs select-none">
        {filterTabs.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/40 font-semibold'
                  : 'bg-[#121216] text-zinc-400 hover:text-zinc-100 border border-zinc-800/80 hover:border-zinc-700'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Applications Table */}
      <div className="bg-[#121216] border border-zinc-800/80 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0e0e11] border-b border-zinc-800/80 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              <tr>
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Company Page</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredApps.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-zinc-500">
                    No applications matching current filters.
                  </td>
                </tr>
              ) : (
                filteredApps.map((app) => (
                  <tr
                    key={app.id}
                    className="hover:bg-zinc-900/50 transition-colors"
                  >
                    {/* Company */}
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => onViewDetails(app)}
                        className="font-medium text-zinc-100 hover:text-emerald-400 transition-colors text-left cursor-pointer"
                      >
                        {app.company}
                      </button>
                    </td>

                    {/* Status Pill */}
                    <td className="py-3 px-4">
                      <select
                        value={app.status}
                        onChange={(e) =>
                          onUpdateStatus(app.id, e.target.value as ApplicationStatus)
                        }
                        className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border outline-none cursor-pointer ${getStatusBadge(
                          app.status
                        )}`}
                      >
                        <option value="applied">Applied</option>
                        <option value="screening">Screening</option>
                        <option value="interview">Interview</option>
                        <option value="offer">Offer</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>

                    {/* Company Page */}
                    <td className="py-3 px-4">
                      {app.jobUrl || app.applicationUrl ? (
                        <a
                          href={app.jobUrl || app.applicationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-zinc-300 hover:text-emerald-400 transition-colors"
                        >
                          <span>Open page</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      ) : (
                        <span className="text-[11px] text-zinc-600">—</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => onDeleteApplication(app.id)}
                        title="Delete"
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-zinc-800/80 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
