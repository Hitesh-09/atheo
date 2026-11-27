'use client';

import React, { useState } from 'react';
import { Application, UserProfile } from '@/types';
import { ResumeItem } from '@/lib/storage';
import {
  FileText,
  Download,
  Eye,
  ExternalLink,
  Plus,
  Check,
  Building,
  Sparkles,
  Calendar,
  X,
  FileCode,
} from 'lucide-react';
import jsPDF from 'jspdf';

interface ResumeVaultPageProps {
  applications: Application[];
  resumes: ResumeItem[];
  userProfile: UserProfile;
  onUpdateAppResume: (appId: string, resumeVersion: string) => void;
  onAddResumeVersion: (resume: ResumeItem) => void;
}

export const ResumeVaultPage: React.FC<ResumeVaultPageProps> = ({
  applications,
  resumes,
  userProfile,
  onUpdateAppResume,
  onAddResumeVersion,
}) => {
  const [selectedPreviewResume, setSelectedPreviewResume] = useState<ResumeItem | null>(null);
  const [isAddResumeOpen, setIsAddResumeOpen] = useState(false);
  const [newResumeName, setNewResumeName] = useState('');
  const [newResumeRole, setNewResumeRole] = useState('');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  // Download ATS-compliant PDF for any resume version
  const handleDownloadResumePDF = (resume: ResumeItem, companyName?: string) => {
    setDownloadingId(resume.id + (companyName || ''));
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const primaryColor = [30, 41, 59]; // slate
      const accentColor = [229, 168, 59]; // atheo gold

      // Name & Title Header
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.setTextColor(30, 41, 59);
      doc.text(userProfile.fullName || 'Hitesh Kumar', 20, 25);

      doc.setFontSize(12);
      doc.setTextColor(100, 116, 139);
      doc.text(resume.targetRole || userProfile.titleSuffix, 20, 32);

      // Contact Line
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(71, 85, 105);
      const contactLine = `${userProfile.email} | ${userProfile.phone} | ${userProfile.address} | ${userProfile.github}`;
      doc.text(contactLine, 20, 39);

      // Divider line
      doc.setDrawColor(203, 213, 225);
      doc.line(20, 43, 190, 43);

      let currentY = 52;

      // Section: Professional Summary
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(30, 41, 59);
      doc.text('PROFESSIONAL SUMMARY', 20, currentY);
      currentY += 6;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85);
      const summaryText = userProfile.experienceSummary;
      const splitSummary = doc.splitTextToSize(summaryText, 170);
      doc.text(splitSummary, 20, currentY);
      currentY += splitSummary.length * 5 + 6;

      // Section: Technical Skills
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(30, 41, 59);
      doc.text('TECHNICAL SKILLS', 20, currentY);
      currentY += 6;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85);
      const skillsText = userProfile.skills.join(' • ');
      const splitSkills = doc.splitTextToSize(skillsText, 170);
      doc.text(splitSkills, 20, currentY);
      currentY += splitSkills.length * 5 + 6;

      // Section: Key Projects & Achievements
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(30, 41, 59);
      doc.text('KEY ACHIEVEMENTS & CONTRIBUTIONS', 20, currentY);
      currentY += 6;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85);

      userProfile.keyAchievements.forEach((ach) => {
        const bulletText = `•  ${ach}`;
        const splitBullet = doc.splitTextToSize(bulletText, 170);
        doc.text(splitBullet, 20, currentY);
        currentY += splitBullet.length * 5 + 3;
      });

      // Target company note if downloaded for a specific job
      if (companyName) {
        currentY += 6;
        doc.setFontSize(8.5);
        doc.setTextColor(148, 163, 184);
        doc.text(`Targeted submission for: ${companyName}`, 20, currentY);
      }

      const fileName = companyName
        ? `${userProfile.fullName.replace(/\s+/g, '_')}_Resume_${companyName.replace(/\s+/g, '_')}.pdf`
        : `${resume.filename || 'Resume.pdf'}`;

      doc.save(fileName);
    } catch (err) {
      console.error('Failed to generate resume PDF', err);
    } finally {
      setDownloadingId(null);
    }
  };

  const handleAddNewResume = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResumeName) return;

    const newResume: ResumeItem = {
      id: `res-${Date.now()}`,
      name: newResumeName.trim(),
      targetRole: newResumeRole.trim() || 'Software Engineer',
      filename: `${newResumeName.replace(/\s+/g, '_')}.pdf`,
      lastUpdated: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };

    onAddResumeVersion(newResume);
    setNewResumeName('');
    setNewResumeRole('');
    setIsAddResumeOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#e5a83b]" />
            <h2 className="text-base font-bold text-white tracking-tight">
              Resume & CV Vault
            </h2>
          </div>
          <p className="text-xs text-[#8a8d98] mt-1">
            Track which resume version was attached to each company application and download PDFs anytime.
          </p>
        </div>

        <button
          onClick={() => setIsAddResumeOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#e5a83b] hover:bg-[#d69a30] text-[#111216] font-bold text-xs transition-all"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Add Resume Version</span>
        </button>
      </div>

      {/* SECTION 1: Master Resumes & CVs */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6c707e]">
            Master Resume & CV Versions
          </h3>
          <span className="text-[11px] text-[#8a8d98]">
            {resumes.length} versions available
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {resumes.map((resume) => (
            <div
              key={resume.id}
              className="bg-[#16171c] border border-[#202229] hover:border-[#2f323e] rounded-2xl p-4 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-[#201d14] border border-[#3b321c] flex items-center justify-center text-[#e5a83b]">
                    <FileCode className="w-4 h-4" />
                  </div>
                  {resume.isDefault && (
                    <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#e5a83b]/10 text-[#e5a83b] border border-[#e5a83b]/20">
                      Default ATS
                    </span>
                  )}
                </div>

                <h4 className="text-sm font-bold text-white mt-1">
                  {resume.name}
                </h4>
                <div className="text-[11px] text-[#8a8d98] mt-0.5">
                  {resume.targetRole}
                </div>
                <div className="text-[10px] text-[#555866] mt-2 font-mono">
                  Updated: {resume.lastUpdated}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 mt-3 border-t border-[#202229] flex items-center justify-between">
                <button
                  onClick={() => setSelectedPreviewResume(resume)}
                  className="flex items-center gap-1 text-xs text-[#8a8d98] hover:text-white transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>

                <button
                  onClick={() => handleDownloadResumePDF(resume)}
                  disabled={downloadingId === resume.id}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#201d14] hover:bg-[#2e2717] text-[#e5a83b] text-xs font-bold border border-[#3b321c] transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{downloadingId === resume.id ? 'Exporting...' : 'PDF'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: Company Application Resume Tracker Table */}
      <div className="bg-[#16171c] border border-[#202229] rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-[#202229] flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">
              Company Applications & Attached Resumes
            </h3>
            <p className="text-[11px] text-[#6c707e]">
              Keep track of which specific CV/resume you sent to each company
            </p>
          </div>
          <span className="text-xs text-[#e5a83b] font-mono">
            {applications.length} Tracked Jobs
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#121318] border-b border-[#202229] text-[10px] font-bold uppercase tracking-wider text-[#6c707e]">
              <tr>
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Date Applied</th>
                <th className="py-3 px-4">Attached Resume / CV Version</th>
                <th className="py-3 px-4 text-right">Download & Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e2027]">
              {applications.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-[#6c707e]">
                    No applications logged yet.
                  </td>
                </tr>
              ) : (
                applications.map((app) => {
                  const currentResume =
                    resumes.find((r) => r.name === app.resumeVersion) ||
                    resumes[0];

                  return (
                    <tr
                      key={app.id}
                      className="hover:bg-[#1a1b22] transition-colors"
                    >
                      {/* Company Name */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">
                            {app.company}
                          </span>
                          {app.jobUrl && (
                            <a
                              href={app.jobUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#6c707e] hover:text-[#e5a83b]"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                        <div className="text-[10px] text-[#6c707e]">
                          {app.jobType} • {app.status}
                        </div>
                      </td>

                      {/* Date Applied */}
                      <td className="py-3.5 px-4 font-mono text-[11px] text-[#8a8d98]">
                        {app.appliedDate || 'Nov 24'}
                      </td>

                      {/* Attached Resume Dropdown */}
                      <td className="py-3.5 px-4">
                        <select
                          value={app.resumeVersion || resumes[0]?.name}
                          onChange={(e) =>
                            onUpdateAppResume(app.id, e.target.value)
                          }
                          className="px-2.5 py-1.5 bg-[#111216] border border-[#202229] text-white text-xs rounded-xl outline-none focus:border-[#e5a83b] cursor-pointer"
                        >
                          {resumes.map((r) => (
                            <option key={r.id} value={r.name}>
                              📄 {r.name}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Download Specific Resume PDF */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() =>
                              handleDownloadResumePDF(currentResume, app.company)
                            }
                            title={`Download Resume sent to ${app.company}`}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#201d14] hover:bg-[#2e2717] text-[#e5a83b] text-xs font-bold border border-[#3b321c] transition-all"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download PDF</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL 1: Resume Document Preview Modal */}
      {selectedPreviewResume && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#16171c] border border-[#202229] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-[#16171c]/95 backdrop-blur-md border-b border-[#202229] px-6 py-4 flex items-center justify-between z-10">
              <div>
                <h3 className="text-sm font-bold text-white">
                  {selectedPreviewResume.name}
                </h3>
                <p className="text-[11px] text-[#6c707e]">
                  {selectedPreviewResume.targetRole}
                </p>
              </div>
              <button
                onClick={() => setSelectedPreviewResume(null)}
                className="p-1.5 rounded-lg text-[#8a8d98] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Resume Preview Document */}
            <div className="p-6">
              <div className="bg-white text-slate-900 rounded-xl p-8 shadow-xl text-xs space-y-4">
                <div className="border-b pb-3">
                  <h1 className="text-2xl font-bold text-slate-900">
                    {userProfile.fullName}
                  </h1>
                  <p className="text-sm font-semibold text-slate-600">
                    {selectedPreviewResume.targetRole}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {userProfile.email} | {userProfile.phone} | {userProfile.address} | {userProfile.github}
                  </p>
                </div>

                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b pb-1 mb-1.5">
                    Professional Summary
                  </h2>
                  <p className="text-slate-700 leading-relaxed text-[11px]">
                    {userProfile.experienceSummary}
                  </p>
                </div>

                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b pb-1 mb-1.5">
                    Skills
                  </h2>
                  <p className="text-slate-700 text-[11px]">
                    {userProfile.skills.join(' • ')}
                  </p>
                </div>

                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b pb-1 mb-1.5">
                    Key Achievements
                  </h2>
                  <ul className="list-disc pl-4 space-y-1 text-slate-700 text-[11px]">
                    {userProfile.keyAchievements.map((ach, i) => (
                      <li key={i}>{ach}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-[#202229] flex justify-end gap-2">
              <button
                onClick={() => setSelectedPreviewResume(null)}
                className="px-4 py-2 rounded-xl text-xs text-[#8a8d98] hover:text-white"
              >
                Close
              </button>
              <button
                onClick={() => handleDownloadResumePDF(selectedPreviewResume)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#e5a83b] hover:bg-[#d69a30] text-[#111216] font-bold text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Add New Resume Version Modal */}
      {isAddResumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#16171c] border border-[#202229] rounded-2xl w-full max-w-md shadow-2xl p-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#202229] mb-4">
              <h3 className="text-sm font-bold text-white">Add Resume Version</h3>
              <button
                onClick={() => setIsAddResumeOpen(false)}
                className="text-[#8a8d98] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddNewResume} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] font-bold uppercase text-[#6c707e] mb-1">
                  Resume Title / Version Name *
                </label>
                <input
                  required
                  type="text"
                  value={newResumeName}
                  onChange={(e) => setNewResumeName(e.target.value)}
                  placeholder="e.g. Frontend Specialist Resume v3"
                  className="w-full px-3.5 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-[#e5a83b]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-[#6c707e] mb-1">
                  Target Role / Domain
                </label>
                <input
                  type="text"
                  value={newResumeRole}
                  onChange={(e) => setNewResumeRole(e.target.value)}
                  placeholder="e.g. React / Next.js / Design Systems"
                  className="w-full px-3.5 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-[#e5a83b]"
                />
              </div>

              <div className="pt-3 border-t border-[#202229] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddResumeOpen(false)}
                  className="px-3.5 py-1.5 rounded-xl text-[#8a8d98] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-[#e5a83b] hover:bg-[#d69a30] text-[#111216] font-bold"
                >
                  Save Version
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
