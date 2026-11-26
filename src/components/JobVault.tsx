'use client';

import React, { useState } from 'react';
import { Application } from '@/types';
import {
  Bookmark,
  Search,
  ExternalLink,
  Copy,
  Check,
  Plus,
  ArrowUpRight,
  Sparkles,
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
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[#e5a83b]" />
            <span>Job Link Vault</span>
          </h2>
          <p className="text-[11px] text-[#8a8d98] mt-0.5">
            Store and access all off-campus company career links and applications in one place.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#e5a83b] hover:bg-[#d69a30] text-[#111216] font-bold text-xs transition-all"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Add Career Link</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#6c707e] absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search saved career links by company or role..."
          className="w-full pl-11 pr-4 py-2.5 bg-[#16171c] border border-[#202229] rounded-2xl text-xs text-white placeholder-[#555866] focus:outline-none focus:border-[#e5a83b] transition-all"
        />
      </div>

      {/* Grid of Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredLinks.map((app) => (
          <div
            key={app.id}
            className="bg-[#16171c] border border-[#202229] hover:border-[#2e313c] rounded-2xl p-4 flex flex-col justify-between transition-all"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h4 className="text-sm font-bold text-white">{app.company}</h4>
                  <div className="text-[11px] text-[#8a8d98]">{app.role}</div>
                </div>

                <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#1f2129] text-[#e5a83b] border border-[#2a2d38]">
                  {app.status}
                </span>
              </div>

              {/* URL */}
              <div className="bg-[#111216] border border-[#202229] rounded-xl p-2.5 my-2.5 text-[11px] text-[#8a8d98] break-all font-mono">
                {app.jobUrl || app.applicationUrl}
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="flex items-center justify-between pt-3 border-t border-[#202229] text-xs">
              <button
                onClick={() =>
                  handleCopy(app.id, app.jobUrl || app.applicationUrl || '')
                }
                className="flex items-center gap-1 text-[#8a8d98] hover:text-white transition-colors"
              >
                {copiedId === app.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#54cf88]" />
                    <span className="text-[#54cf88]">Copied</span>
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
                  className="px-2 py-1 rounded-lg bg-[#201d14] text-[#e5a83b] text-[10px] font-bold border border-[#3b321c]"
                >
                  Letter
                </button>

                <a
                  href={app.jobUrl || app.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-3 py-1 rounded-lg bg-[#111216] text-white hover:bg-[#1d1f27] text-xs font-semibold"
                >
                  <span>Open</span>
                  <ArrowUpRight className="w-3 h-3 text-[#e5a83b]" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
