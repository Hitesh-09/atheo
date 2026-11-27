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
  X,
  FileCode,
  Upload,
  Trash2,
} from 'lucide-react';
import jsPDF from 'jspdf';

interface ResumeVaultPageProps {
  applications: Application[];
  resumes: ResumeItem[];
  userProfile: UserProfile;
  onUpdateAppResume: (appId: string, resumeVersion: string) => void;
  onAddResumeVersion: (resume: ResumeItem) => void;
  onDeleteResumeVersion?: (id: string) => void;
}

export const ResumeVaultPage: React.FC<ResumeVaultPageProps> = ({
  applications,
  resumes,
  userProfile,
  onUpdateAppResume,
  onAddResumeVersion,
  onDeleteResumeVersion,
}) => {
  const [selectedPreviewResume, setSelectedPreviewResume] = useState<ResumeItem | null>(null);
  const [isAddResumeOpen, setIsAddResumeOpen] = useState(false);
  const [newResumeName, setNewResumeName] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedFileDataUrl, setUploadedFileDataUrl] = useState('');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        setUploadedFileDataUrl(event.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadResumePDF = (resume: ResumeItem, companyName?: string) => {
    setDownloadingId(resume.id + (companyName || ''));
    try {
      if (resume.fileDataUrl) {
        const a = document.createElement('a');
        a.href = resume.fileDataUrl;
        a.download = companyName
          ? `${resume.name.replace(/\s+/g, '_')}_${companyName.replace(/\s+/g, '_')}.pdf`
          : resume.filename || `${resume.name.replace(/\s+/g, '_')}.pdf`;
        a.click();
        return;
      }

      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.text(userProfile.fullName || 'Resume', 20, 25);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.text(resume.name, 20, 34);
      doc.save(resume.filename || 'Resume.pdf');
    } catch (err) {
      console.error('Failed to download resume PDF', err);
    } finally {
      setDownloadingId(null);
    }
  };

  const handleAddNewResume = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResumeName.trim()) return;

    const newResume: ResumeItem = {
      id: `res-${Date.now()}`,
      name: newResumeName.trim(),
      targetRole: uploadedFileName || 'Uploaded PDF',
      filename: uploadedFileName || `${newResumeName.trim().replace(/\s+/g, '_')}.pdf`,
      lastUpdated: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      fileDataUrl: uploadedFileDataUrl || undefined,
    };

    onAddResumeVersion(newResume);
    setNewResumeName('');
    setUploadedFileName('');
    setUploadedFileDataUrl('');
    setIsAddResumeOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="bg-[#121216] border border-zinc-800/80 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-zinc-300" />
            <h2 className="text-sm font-semibold text-zinc-100 tracking-tight">
              Resume & CV Vault
            </h2>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Upload your own resume PDFs and track which version was attached to each company application.
          </p>
        </div>

        <button
          onClick={() => setIsAddResumeOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs transition-colors"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Add Resume Version</span>
        </button>
      </div>

      {/* SECTION 1: Uploaded Master Resumes & CVs */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            My Uploaded Resumes & CVs
          </h3>
          <span className="text-[11px] text-zinc-500">
            {resumes.length} {resumes.length === 1 ? 'version' : 'versions'}
          </span>
        </div>

        {resumes.length === 0 ? (
          <div className="bg-[#121216] border border-dashed border-zinc-800 rounded-xl p-8 text-center">
            <p className="text-xs text-zinc-400 mb-3">
              No resumes uploaded yet. Click &quot;Add Resume Version&quot; above to import your PDF.
            </p>
            <button
              onClick={() => setIsAddResumeOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-medium transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import Resume PDF</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {resumes.map((resume) => (
              <div
                key={resume.id}
                className="bg-[#121216] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-4 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300">
                      <FileCode className="w-4 h-4" />
                    </div>
                    {onDeleteResumeVersion && (
                      <button
                        onClick={() => onDeleteResumeVersion(resume.id)}
                        title="Delete resume"
                        className="p-1 rounded-md text-zinc-500 hover:text-rose-400 hover:bg-zinc-900 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <h4 className="text-sm font-semibold text-zinc-100 mt-1">
                    {resume.name}
                  </h4>
                  <div className="text-[11px] text-zinc-400 mt-0.5 truncate">
                    {resume.filename}
                  </div>
                  <div className="text-[10px] text-zinc-500 mt-2 font-mono">
                    Added: {resume.lastUpdated}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 mt-3 border-t border-zinc-800/80 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedPreviewResume(resume)}
                    className="flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-100 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>

                  <button
                    onClick={() => handleDownloadResumePDF(resume)}
                    disabled={downloadingId === resume.id}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-medium transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{downloadingId === resume.id ? 'Exporting...' : 'PDF'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SECTION 2: Company Application Resume Tracker Table */}
      <div className="bg-[#121216] border border-zinc-800/80 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-zinc-800/80 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">
              Company Applications & Attached Resumes
            </h3>
            <p className="text-[11px] text-zinc-500">
              Select which uploaded resume/CV you attached to each company
            </p>
          </div>
          <span className="text-xs text-zinc-400 font-mono">
            {applications.length} Tracked Jobs
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0e0e11] border-b border-zinc-800/80 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              <tr>
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Date Applied</th>
                <th className="py-3 px-4">Attached Resume / CV Version</th>
                <th className="py-3 px-4 text-right">Download & Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {applications.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-zinc-500">
                    No applications logged yet.
                  </td>
                </tr>
              ) : (
                applications.map((app) => {
                  const matchedResume = resumes.find((r) => r.name === app.resumeVersion);

                  return (
                    <tr
                      key={app.id}
                      className="hover:bg-zinc-900/50 transition-colors"
                    >
                      {/* Company Name */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-zinc-100">
                            {app.company}
                          </span>
                          {app.jobUrl && (
                            <a
                              href={app.jobUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-zinc-500 hover:text-zinc-200"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                        <div className="text-[10px] text-zinc-500">
                          {app.jobType} • {app.status}
                        </div>
                      </td>

                      {/* Date Applied */}
                      <td className="py-3.5 px-4 font-mono text-[11px] text-zinc-400">
                        {app.appliedDate || 'Nov 24'}
                      </td>

                      {/* Attached Resume Dropdown (Only shows user-uploaded resumes) */}
                      <td className="py-3.5 px-4">
                        <select
                          value={matchedResume ? matchedResume.name : ''}
                          onChange={(e) =>
                            onUpdateAppResume(app.id, e.target.value)
                          }
                          disabled={resumes.length === 0}
                          className="px-2.5 py-1.5 bg-[#09090b] border border-zinc-800 text-zinc-200 text-xs rounded-lg outline-none focus:border-zinc-600 cursor-pointer disabled:opacity-50"
                        >
                          {resumes.length === 0 ? (
                            <option value="">No resumes uploaded yet</option>
                          ) : (
                            <>
                              <option value="">-- Select Resume --</option>
                              {resumes.map((r) => (
                                <option key={r.id} value={r.name}>
                                  {r.name}
                                </option>
                              ))}
                            </>
                          )}
                        </select>
                      </td>

                      {/* Download Specific Resume PDF */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            disabled={!matchedResume}
                            onClick={() =>
                              matchedResume && handleDownloadResumePDF(matchedResume, app.company)
                            }
                            title={
                              matchedResume
                                ? `Download ${matchedResume.name} for ${app.company}`
                                : 'Select a resume first'
                            }
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#121216] border border-zinc-800 rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">
                  {selectedPreviewResume.name}
                </h3>
                <p className="text-[11px] text-zinc-500">
                  {selectedPreviewResume.filename}
                </p>
              </div>
              <button
                onClick={() => setSelectedPreviewResume(null)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto bg-[#09090b]">
              {selectedPreviewResume.fileDataUrl ? (
                <iframe
                  src={selectedPreviewResume.fileDataUrl}
                  className="w-full h-[65vh] rounded-lg border border-zinc-800 bg-white"
                  title={selectedPreviewResume.name}
                />
              ) : (
                <div className="p-10 text-center text-xs text-zinc-400">
                  No PDF file was attached to this entry.
                </div>
              )}
            </div>

            <div className="p-4 border-t border-zinc-800 flex justify-end gap-2">
              <button
                onClick={() => setSelectedPreviewResume(null)}
                className="px-4 py-1.5 rounded-lg text-xs text-zinc-400 hover:text-white"
              >
                Close
              </button>
              <button
                onClick={() => handleDownloadResumePDF(selectedPreviewResume)}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Add New Resume Version Modal (Title + Import PDF) */}
      {isAddResumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#121216] border border-zinc-800 rounded-xl w-full max-w-md shadow-2xl p-6">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-4">
              <h3 className="text-sm font-semibold text-zinc-100">Add Resume Version</h3>
              <button
                onClick={() => setIsAddResumeOpen(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddNewResume} className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] font-semibold uppercase text-zinc-500 mb-1.5">
                  Resume Title *
                </label>
                <input
                  required
                  type="text"
                  value={newResumeName}
                  onChange={(e) => setNewResumeName(e.target.value)}
                  placeholder="e.g. Full Stack Resume v2"
                  className="w-full px-3.5 py-2 bg-[#09090b] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-zinc-600"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase text-zinc-500 mb-1.5">
                  Import Resume PDF *
                </label>
                <label className="flex flex-col items-center justify-center w-full h-24 border border-dashed border-zinc-700 hover:border-zinc-500 rounded-lg cursor-pointer bg-[#09090b] transition-colors">
                  <div className="flex flex-col items-center justify-center pt-2 pb-2">
                    <Upload className="w-5 h-5 text-zinc-400 mb-1.5" />
                    <p className="text-xs text-zinc-300 font-medium">
                      {uploadedFileName || 'Click to select PDF file'}
                    </p>
                  </div>
                  <input
                    required
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="pt-3 border-t border-zinc-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddResumeOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold"
                >
                  Save Resume
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
