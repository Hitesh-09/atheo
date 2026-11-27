'use client';

import React, { useState } from 'react';
import { Application, ApplicationStatus } from '@/types';
import {
  Search,
  ExternalLink,
  Sparkles,
  Trash2,
  Star,
  Copy,
  Check,
} from 'lucide-react';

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
  onEditApplication,
  onDeleteApplication,
  onGenerateCoverLetter,
  onViewDetails,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('active');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeApps = applications.filter(
    (a) => a.status === 'applied' || a.status === 'screening' || a.status === 'interview'
  );

  const filteredApps = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      (app.role && app.role.toLowerCase().includes(search.toLowerCase())) ||
      (app.location && app.location.toLowerCase().includes(search.toLowerCase()));

    if (!matchesSearch) return false;

    if (filter === 'all') return true;
    if (filter === 'active') {
      return (
        app.status === 'applied' ||
        app.status === 'screening' ||
        app.status === 'interview'
      );
    }
    if (filter === 'favorites') return favorites[app.id];
    return app.status === filter;
  }).sort((a, b) => {
    const dateA = a.appliedDate || '';
    const dateB = b.appliedDate || '';
    return sortOrder === 'desc'
      ? dateB.localeCompare(dateA)
      : dateA.localeCompare(dateB);
  });

  const allSelected =
    filteredApps.length > 0 && filteredApps.every((app) => selectedIds[app.id]);

  const toggleSelectAll = () => {
    if (allSelected) {
      const next = { ...selectedIds };
      filteredApps.forEach((app) => {
        delete next[app.id];
      });
      setSelectedIds(next);
    } else {
      const next = { ...selectedIds };
      filteredApps.forEach((app) => {
        next[app.id] = true;
      });
      setSelectedIds(next);
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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

  const handleCopyLink = (app: Application, e: React.MouseEvent) => {
    e.stopPropagation();
    const url = app.jobUrl || app.applicationUrl || '';
    if (url) {
      navigator.clipboard.writeText(url);
      setCopiedId(app.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const filterTabs = [
    { id: 'all', label: `All ${applications.length}` },
    { id: 'active', label: `Active ${activeApps.length}` },
    {
      id: 'favorites',
      label: `★ Favorites ${Object.values(favorites).filter(Boolean).length}`,
    },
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
                  ? 'bg-zinc-100 text-zinc-950 font-semibold'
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
                <th className="py-3 px-4 w-8">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    className="rounded bg-zinc-900 border-zinc-700 accent-zinc-100 cursor-pointer"
                  />
                </th>
                <th
                  onClick={() => setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
                  className="py-3 px-4 cursor-pointer hover:text-zinc-200 select-none transition-colors"
                >
                  Date {sortOrder === 'desc' ? '↓' : '↑'}
                </th>
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Company Page</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredApps.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-zinc-500">
                    No applications matching current filters.
                  </td>
                </tr>
              ) : (
                filteredApps.map((app) => (
                  <tr
                    key={app.id}
                    onClick={() => onViewDetails(app)}
                    className="hover:bg-zinc-900/50 cursor-pointer transition-colors group"
                  >
                    {/* Checkbox */}
                    <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={!!selectedIds[app.id]}
                        onChange={() => toggleSelectOne(app.id)}
                        className="rounded bg-zinc-900 border-zinc-700 accent-zinc-100 cursor-pointer"
                      />
                    </td>

                    {/* Date */}
                    <td className="py-3 px-4 text-zinc-400 whitespace-nowrap font-mono text-[11px]">
                      {app.appliedDate || 'Nov 24'}
                    </td>

                    {/* Company (with direct career link indicator) */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5 font-medium text-zinc-100 group-hover:text-white transition-colors">
                        <span>{app.company}</span>
                        {app.jobUrl && (
                          <a
                            href={app.jobUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-zinc-500 hover:text-zinc-200 p-0.5"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </td>

                    {/* Status Pill */}
                    <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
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

                    {/* Company Page Direct Link */}
                    <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                      {app.jobUrl || app.applicationUrl ? (
                        <a
                          href={app.jobUrl || app.applicationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-100 transition-colors max-w-[220px]"
                          title={app.jobUrl || app.applicationUrl}
                        >
                          <span className="truncate">
                            {(app.jobUrl || app.applicationUrl || '').replace(/^https?:\/\/(www\.)?/, '')}
                          </span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      ) : (
                        <span className="text-[11px] text-zinc-600">—</span>
                      )}
                    </td>

                    {/* Actions: Tailor Cover Letter, Favorite, Copy Link, Delete */}
                    <td
                      className="py-3 px-4 text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-end gap-1 text-zinc-500">
                        {/* Cover Letter Studio Generator Shortcut */}
                        <button
                          onClick={() => onGenerateCoverLetter(app)}
                          title="Generate Cover Letter"
                          className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 border border-zinc-700/60 text-[10px] font-medium transition-colors mr-1"
                        >
                          <Sparkles className="w-3 h-3 text-zinc-300" />
                          <span>Letter</span>
                        </button>

                        {/* Favorite Star */}
                        <button
                          onClick={(e) => toggleFavorite(app.id, e)}
                          className="p-1 rounded hover:text-zinc-200 transition-colors"
                        >
                          <Star
                            className={`w-3.5 h-3.5 ${
                              favorites[app.id]
                                ? 'fill-zinc-100 text-zinc-100'
                                : ''
                            }`}
                          />
                        </button>

                        {/* Copy Link */}
                        <button
                          onClick={(e) => handleCopyLink(app, e)}
                          title="Copy Link"
                          className="p-1 rounded hover:text-zinc-200 transition-colors"
                        >
                          {copiedId === app.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => onDeleteApplication(app.id)}
                          title="Delete"
                          className="p-1 rounded hover:text-rose-400 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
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
