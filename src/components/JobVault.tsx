'use client';

import React, { useState } from 'react';
import { Application } from '@/types';
import {
  Bookmark,
  Search,
  ExternalLink,
  Copy,
  Check,
  Building,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  Briefcase,
} from 'lucide-react';

interface JobVaultProps {
  applications: Application[];
  onOpenAddModal: () => void;
  onGenerateCoverLetter: (app: Application) => void;
}

export const JobVault: React.FC<JobVaultProps> = ({
  applications,
  onOpenAddModal,
  onGenerateCoverLetter,
}) => {
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filter applications that have either jobUrl or applicationUrl
  const links = applications.filter((app) => app.jobUrl || app.applicationUrl);

  const filteredLinks = links.filter(
    (app) =>
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase()) ||
      (app.jobUrl && app.jobUrl.toLowerCase().includes(search.toLowerCase()))
  );

  const handleCopy = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Vault Header Banner */}
      <div className="bg-gradient-to-r from-[#101726] via-[#141d30] to-[#101726] border border-[#1f2b42] rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Bookmark className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Job Link Vault
              </h2>
              <p className="text-xs text-slate-400 mt-0.5 max-w-xl">
                Never lose an off-campus application or career page link again. All
                company job postings, career URLs, and Workday portals are securely
                stored here with your applied record.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-lg shadow-indigo-600/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Career Link</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-3 bg-[#101726] border border-[#1f2b42] p-3 rounded-2xl">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search saved career links by company or role..."
            className="w-full pl-10 pr-4 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>
        <span className="text-xs text-slate-400 px-2 font-medium">
          {filteredLinks.length} Vault Links
        </span>
      </div>

      {/* Grid of Saved Career Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLinks.map((app) => (
          <div
            key={app.id}
            className="bg-[#101726] border border-[#1f2b42] hover:border-[#2d3f60] rounded-2xl p-4 flex flex-col justify-between transition-all hover:shadow-xl group"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#182338] border border-[#23314c] flex items-center justify-center font-bold text-xs text-indigo-400">
                    {app.company.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                      {app.company}
                    </h4>
                    <span className="text-[11px] text-slate-400">
                      {app.role}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                    app.status === 'offer'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : app.status === 'interview'
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                      : app.status === 'screening'
                      ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                      : app.status === 'applied'
                      ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                      : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                  }`}
                >
                  {app.status}
                </span>
              </div>

              {/* URL preview */}
              <div className="bg-[#0b101c] border border-[#1b2538] rounded-xl p-2.5 my-3 text-[11px] text-slate-400 break-all font-mono">
                {app.jobUrl || app.applicationUrl}
              </div>
            </div>

            {/* Bottom actions */}
            <div className="flex items-center justify-between pt-3 border-t border-[#1b2538] text-xs">
              <button
                onClick={() =>
                  handleCopy(app.id, app.jobUrl || app.applicationUrl || '')
                }
                className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
              >
                {copiedId === app.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy URL</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onGenerateCoverLetter(app)}
                  className="px-2.5 py-1 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 text-[11px] font-medium border border-indigo-500/30 transition-all"
                >
                  Cover Letter
                </button>

                <a
                  href={app.jobUrl || app.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-3 py-1 rounded-lg bg-[#182338] hover:bg-[#202f4a] text-white font-medium text-xs transition-colors"
                >
                  <span>Open</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
