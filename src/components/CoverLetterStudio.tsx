'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Application, CoverLetterData, UserProfile } from '@/types';
import { generateCoverLetterFromTemplate } from '@/lib/generator';
import {
  Sparkles,
  Download,
  Printer,
  Save,
  Check,
  RefreshCw,
  Copy,
  ChevronRight,
  FileText,
  Building,
  Briefcase,
  Sliders,
  Palette,
  ExternalLink,
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface CoverLetterStudioProps {
  applications: Application[];
  selectedAppForLetter: Application | null;
  userProfile: UserProfile;
  onSaveCoverLetter: (letter: CoverLetterData) => void;
  onLinkLetterToApplication: (appId: string, letterId: string) => void;
}

export const CoverLetterStudio: React.FC<CoverLetterStudioProps> = ({
  applications,
  selectedAppForLetter,
  userProfile,
  onSaveCoverLetter,
  onLinkLetterToApplication,
}) => {
  const [selectedAppId, setSelectedAppId] = useState<string>(
    selectedAppForLetter ? selectedAppForLetter.id : applications[0]?.id || ''
  );

  const [company, setCompany] = useState<string>(
    selectedAppForLetter ? selectedAppForLetter.company : applications[0]?.company || 'Stripe'
  );
  const [role, setRole] = useState<string>(
    selectedAppForLetter ? selectedAppForLetter.role : applications[0]?.role || 'Software Engineer'
  );
  const [jobDescription, setJobDescription] = useState<string>(
    selectedAppForLetter?.jobDescription ||
      'Looking for a talented software engineer to build scalable backend microservices, modern frontend web apps in React/TypeScript, and reliable cloud deployments.'
  );

  const [recipientName, setRecipientName] = useState<string>('Hiring Team');
  const [recipientTitle, setRecipientTitle] = useState<string>('Recruitment Lead');
  const [companyAddress, setCompanyAddress] = useState<string>(
    `${company} Headquarters`
  );

  const [accentColor, setAccentColor] = useState<string>(
    userProfile.defaultAccentColor || '#2b4c7e'
  );

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const [copiedSuccess, setCopiedSuccess] = useState<boolean>(false);

  // Active cover letter state
  const [letterData, setLetterData] = useState<CoverLetterData>(() =>
    generateCoverLetterFromTemplate({
      company,
      role,
      jobDescription,
      recipientName,
      recipientTitle,
      companyAddress,
      userProfile,
    })
  );

  const letterRef = useRef<HTMLDivElement>(null);

  // Update company & role when dropdown changes
  const handleSelectApplication = (appId: string) => {
    setSelectedAppId(appId);
    const target = applications.find((a) => a.id === appId);
    if (target) {
      setCompany(target.company);
      setRole(target.role);
      if (target.jobDescription) {
        setJobDescription(target.jobDescription);
      }
      setCompanyAddress(`${target.company} Careers Department`);

      // Auto update preview
      const generated = generateCoverLetterFromTemplate({
        company: target.company,
        role: target.role,
        jobDescription: target.jobDescription || jobDescription,
        recipientName,
        recipientTitle,
        companyAddress: `${target.company} Careers Department`,
        userProfile,
      });
      setLetterData(generated);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/generate-cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company,
          role,
          jobDescription,
          recipientName,
          recipientTitle,
          companyAddress,
          userProfile,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setLetterData({
          ...data,
          accentColor,
        });
      } else {
        // Fallback to local generator
        const local = generateCoverLetterFromTemplate({
          company,
          role,
          jobDescription,
          recipientName,
          recipientTitle,
          companyAddress,
          userProfile,
        });
        setLetterData({ ...local, accentColor });
      }
    } catch (err) {
      console.warn('Network call failed, generating locally', err);
      const local = generateCoverLetterFromTemplate({
        company,
        role,
        jobDescription,
        recipientName,
        recipientTitle,
        companyAddress,
        userProfile,
      });
      setLetterData({ ...local, accentColor });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    onSaveCoverLetter(letterData);
    if (selectedAppId) {
      onLinkLetterToApplication(selectedAppId, letterData.id);
    }
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleCopyText = () => {
    const fullText = `${letterData.fullName} ${letterData.titleSuffix}
${letterData.senderAddress} | ${letterData.senderPhone} | ${letterData.senderEmail}

${letterData.date}

${letterData.recipientName}
${letterData.recipientTitle}
${letterData.company}

${letterData.salutation}

${letterData.introParagraph}

${letterData.bodyParagraph1}

${letterData.bulletPoints.map((b) => `• ${b}`).join('\n')}

${letterData.bodyParagraph2}

${letterData.closingParagraph}

${letterData.signoff}
${letterData.fullName}`;

    navigator.clipboard.writeText(fullText);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  // High-Quality PDF Download matching the exact user template
  const handleDownloadPDF = async () => {
    if (!letterRef.current) return;
    setIsDownloading(true);

    try {
      const element = letterRef.current;
      const canvas = await html2canvas(element, {
        scale: 2.5,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, Math.min(pdfHeight, 297));
      const cleanFileName = `Cover_Letter_${company.replace(/\s+/g, '_')}_${userProfile.fullName.replace(/\s+/g, '_')}.pdf`;
      pdf.save(cleanFileName);
    } catch (err) {
      console.error('PDF export failed, falling back to print dialog', err);
      window.print();
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Studio Header Bar */}
      <div className="no-print bg-[#101726] border border-[#1f2b42] rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold text-white tracking-tight">
              AI Cover Letter Studio
            </h2>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              Template Locked
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Preserves your custom header, contact positioning, and 1-page ATS
            format. AI customizes the relevant achievements and paragraphs to the JD.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <button
            onClick={handleCopyText}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#182338] hover:bg-[#202f4a] text-slate-300 text-xs font-medium border border-[#23314c] transition-all"
          >
            {copiedSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Text</span>
              </>
            )}
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-semibold transition-all"
          >
            {savedSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Saved!</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>Save Letter</span>
              </>
            )}
          </button>

          <button
            onClick={handlePrint}
            title="Browser Print Preview"
            className="p-2 rounded-xl bg-[#182338] hover:bg-[#202f4a] text-slate-300 border border-[#23314c] transition-all"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 active:scale-95 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>{isDownloading ? 'Generating PDF...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>

      {/* Main Studio Grid: Left Inputs vs Right Template Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Controls & JD Input */}
        <div className="no-print lg:col-span-5 space-y-4">
          <div className="bg-[#101726] border border-[#1f2b42] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#1b2538] pb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                Target Job & Inputs
              </h3>

              {/* Preset Color Swatches */}
              <div className="flex items-center gap-1.5">
                {[
                  { name: 'Navy Blue (Template)', color: '#2b4c7e' },
                  { name: 'Royal Indigo', color: '#3730a3' },
                  { name: 'Slate Steel', color: '#1e293b' },
                  { name: 'Emerald', color: '#065f46' },
                ].map((c) => (
                  <button
                    key={c.color}
                    onClick={() => {
                      setAccentColor(c.color);
                      setLetterData((prev) => ({ ...prev, accentColor: c.color }));
                    }}
                    title={c.name}
                    style={{ backgroundColor: c.color }}
                    className={`w-4 h-4 rounded-full border transition-all ${
                      accentColor === c.color
                        ? 'border-white scale-125 shadow-md ring-2 ring-indigo-500/40'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Application Quick Linker */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                Link with Tracked Application
              </label>
              <select
                value={selectedAppId}
                onChange={(e) => handleSelectApplication(e.target.value)}
                className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="">-- Custom (No linked application) --</option>
                {applications.map((app) => (
                  <option key={app.id} value={app.id}>
                    {app.company} — {app.role} ({app.status})
                  </option>
                ))}
              </select>
            </div>

            {/* Company & Role */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => {
                    setCompany(e.target.value);
                    setLetterData((prev) => ({ ...prev, company: e.target.value }));
                  }}
                  placeholder="e.g. Stripe, Google, DoorDash"
                  className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Job Role / Title
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => {
                    setRole(e.target.value);
                    setLetterData((prev) => ({ ...prev, role: e.target.value }));
                  }}
                  placeholder="e.g. Backend Engineer"
                  className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Recipient Details */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Recipient / Hiring Manager
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => {
                    setRecipientName(e.target.value);
                    setLetterData((prev) => ({
                      ...prev,
                      recipientName: e.target.value,
                      salutation: `Dear ${e.target.value}:`,
                    }));
                  }}
                  placeholder="e.g. Hiring Team or Mr. Smith"
                  className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Recipient Role / Title
                </label>
                <input
                  type="text"
                  value={recipientTitle}
                  onChange={(e) => {
                    setRecipientTitle(e.target.value);
                    setLetterData((prev) => ({
                      ...prev,
                      recipientTitle: e.target.value,
                    }));
                  }}
                  placeholder="e.g. Recruitment Lead"
                  className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Job Description Textarea */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[11px] font-semibold text-slate-400">
                  Job Description (Paste Career Page JD here)
                </label>
                <span className="text-[10px] text-slate-500">
                  {jobDescription.length} chars
                </span>
              </div>
              <textarea
                rows={6}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the full job description from the career page. The AI reads requirements, frameworks, and qualifications to adapt the template bullet points..."
                className="w-full px-3 py-2 bg-[#090d16] border border-[#1f2b42] rounded-xl text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-all font-mono"
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !company || !role}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/20 active:scale-[0.98] disabled:opacity-50 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>
                {isGenerating
                  ? 'Analyzing JD & Tailoring Template...'
                  : 'Generate Tailored Cover Letter'}
              </span>
            </button>
          </div>

          {/* Quick Instructions Banner */}
          <div className="bg-[#0e1627] border border-[#1b263b] rounded-2xl p-4 text-[11px] text-slate-400 space-y-1.5">
            <div className="font-semibold text-slate-200 flex items-center gap-1.5">
              <span>💡 Interactive Document Editing</span>
            </div>
            <p>
              You can click and edit any paragraph or bullet point directly on the
              right side preview before hitting <b>Download PDF</b>.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Pixel-Perfect User Template Preview */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full flex items-center justify-between pb-2 px-1 text-xs text-slate-400 no-print">
            <span className="font-medium text-slate-300">
              Template Preview (Standard Letter / A4 1-Page Layout)
            </span>
            <span className="text-[11px] text-slate-500">
              Accents: {accentColor}
            </span>
          </div>

          {/* The Document Container: Matches the user's template exactly */}
          <div className="w-full overflow-x-auto flex justify-center p-2 sm:p-4 bg-[#070b13] rounded-2xl border border-[#1f2b42]">
            <div
              ref={letterRef}
              id="cover-letter-document"
              className="print-container bg-white text-slate-900 shadow-2xl relative transition-all"
              style={{
                width: '100%',
                maxWidth: '680px',
                minHeight: '880px',
                padding: '42px 46px 42px 46px',
                fontFamily:
                  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
                color: '#1f2937',
                fontSize: '13px',
                lineHeight: '1.55',
              }}
            >
              {/* TOP ACCENT LINE (Exactly like the template screenshot) */}
              <div
                style={{
                  height: '4px',
                  backgroundColor: accentColor,
                  width: '100%',
                  marginBottom: '26px',
                  borderRadius: '2px',
                }}
              />

              {/* HEADER: Name on Left, Contact on Right */}
              <div className="flex items-start justify-between gap-4 pb-6 mb-4">
                {/* Left: Full Name in accent color */}
                <div>
                  <div
                    style={{
                      color: accentColor,
                      fontSize: '28px',
                      fontWeight: '800',
                      letterSpacing: '-0.025em',
                      lineHeight: '1.15',
                    }}
                  >
                    {letterData.fullName}
                  </div>
                  <div
                    style={{
                      color: accentColor,
                      fontSize: '20px',
                      fontWeight: '700',
                      letterSpacing: '-0.015em',
                      marginTop: '2px',
                    }}
                  >
                    {letterData.titleSuffix}
                  </div>
                </div>

                {/* Right: Contact Information (Right-aligned dark gray) */}
                <div
                  style={{
                    textAlign: 'right',
                    fontSize: '11.5px',
                    color: '#4b5563',
                    lineHeight: '1.45',
                  }}
                >
                  <div>{letterData.senderAddress}</div>
                  <div>{letterData.senderPhone}</div>
                  <div>{letterData.senderEmail}</div>
                  <div>{letterData.senderWebsite}</div>
                </div>
              </div>

              {/* DATE & RECIPIENT BLOCK */}
              <div style={{ marginBottom: '20px', color: '#111827' }}>
                <div style={{ fontWeight: '500', marginBottom: '16px' }}>
                  {letterData.date}
                </div>

                <div style={{ fontWeight: '700', color: '#111827' }}>
                  {letterData.recipientName}
                </div>
                <div style={{ color: '#4b5563', fontSize: '12px' }}>
                  {letterData.recipientTitle}
                </div>
                <div style={{ color: '#4b5563', fontSize: '12px' }}>
                  {letterData.company}
                </div>
                <div style={{ color: '#4b5563', fontSize: '12px' }}>
                  {letterData.companyAddress}
                </div>
              </div>

              {/* SALUTATION */}
              <div
                style={{
                  fontWeight: '700',
                  color: '#111827',
                  marginBottom: '14px',
                }}
              >
                {letterData.salutation}
              </div>

              {/* BODY: INTRO PARAGRAPH */}
              <div
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) =>
                  setLetterData((prev) => ({
                    ...prev,
                    introParagraph: e.currentTarget.innerText,
                  }))
                }
                style={{
                  marginBottom: '12px',
                  color: '#374151',
                  textAlign: 'justify',
                }}
              >
                {letterData.introParagraph}
              </div>

              {/* BODY PARAGRAPH 1: Technical & Scope Fit */}
              <div
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) =>
                  setLetterData((prev) => ({
                    ...prev,
                    bodyParagraph1: e.currentTarget.innerText,
                  }))
                }
                style={{
                  marginBottom: '12px',
                  color: '#374151',
                  textAlign: 'justify',
                }}
              >
                {letterData.bodyParagraph1}
              </div>

              {/* BULLET POINTS (Achievements tailored to JD) */}
              <div style={{ marginBottom: '12px', paddingLeft: '8px' }}>
                {letterData.bulletPoints.map((bullet, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      marginBottom: '6px',
                      color: '#374151',
                    }}
                  >
                    <span
                      style={{
                        marginRight: '8px',
                        color: accentColor,
                        fontWeight: 'bold',
                        fontSize: '14px',
                        lineHeight: '1.3',
                      }}
                    >
                      •
                    </span>
                    <span
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => {
                        const newBullets = [...letterData.bulletPoints];
                        newBullets[idx] = e.currentTarget.innerText;
                        setLetterData((prev) => ({
                          ...prev,
                          bulletPoints: newBullets,
                        }));
                      }}
                      style={{ flex: 1, textAlign: 'justify' }}
                    >
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>

              {/* BODY PARAGRAPH 2: Team/Culture Alignment */}
              <div
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) =>
                  setLetterData((prev) => ({
                    ...prev,
                    bodyParagraph2: e.currentTarget.innerText,
                  }))
                }
                style={{
                  marginBottom: '12px',
                  color: '#374151',
                  textAlign: 'justify',
                }}
              >
                {letterData.bodyParagraph2}
              </div>

              {/* CLOSING PARAGRAPH: Contact & Interview Request */}
              <div
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) =>
                  setLetterData((prev) => ({
                    ...prev,
                    closingParagraph: e.currentTarget.innerText,
                  }))
                }
                style={{
                  marginBottom: '24px',
                  color: '#374151',
                  textAlign: 'justify',
                }}
              >
                {letterData.closingParagraph}
              </div>

              {/* SIGN-OFF & SIGNATURE */}
              <div style={{ color: '#111827' }}>
                <div style={{ marginBottom: '16px' }}>{letterData.signoff}</div>
                <div style={{ fontWeight: '700', fontSize: '14px' }}>
                  {letterData.fullName}
                </div>
                <div style={{ color: '#4b5563', fontSize: '12px' }}>
                  {letterData.titleSuffix}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
