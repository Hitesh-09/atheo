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
  Copy,
  Building,
  Briefcase,
  FileText,
  Sliders,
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
      'Looking for a passionate Software Engineer to design, build, and deploy reliable APIs, modern responsive frontend interfaces, and scalable distributed cloud systems.'
  );

  const [recipientName, setRecipientName] = useState<string>('Hiring Team');
  const [recipientTitle, setRecipientTitle] = useState<string>('Engineering Recruitment Lead');
  const [companyAddress, setCompanyAddress] = useState<string>(
    `${company} Careers Department`
  );
  const [letterDate, setLetterDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  const formatDisplayDate = (isoDate: string) => {
    if (!isoDate) return '';
    const d = new Date(`${isoDate}T00:00:00`);
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(d);
  };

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
        setLetterData(data);
      } else {
        const local = generateCoverLetterFromTemplate({
          company,
          role,
          jobDescription,
          recipientName,
          recipientTitle,
          companyAddress,
          userProfile,
        });
        setLetterData(local);
      }
    } catch (err) {
      const local = generateCoverLetterFromTemplate({
        company,
        role,
        jobDescription,
        recipientName,
        recipientTitle,
        companyAddress,
        userProfile,
      });
      setLetterData(local);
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
    setTimeout(() => setSavedSuccess(false), 2000);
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
      const cleanFileName = `Cover_Letter_${company.replace(/\s+/g, '_')}.pdf`;
      pdf.save(cleanFileName);
    } catch (err) {
      console.error('PDF export fallback', err);
      window.print();
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Top Banner in Black & Gold */}
      <div className="no-print bg-[#16171c] border border-[#202229] rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-zinc-100" />
            <span>AI Cover Letter Generator</span>
          </h2>
          <p className="text-[11px] text-[#8a8d98] mt-0.5">
            Locked preset template. Paste any JD and generate a tailored 1-page PDF.
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={handleCopyText}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#262832] bg-[#111216] hover:bg-[#1a1c24] text-[#a0a3b1] hover:text-white text-xs font-medium transition-all"
          >
            {copiedSuccess ? (
              <Check className="w-3.5 h-3.5 text-[#54cf88]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedSuccess ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#262832] bg-[#111216] hover:bg-[#1a1c24] text-[#a0a3b1] hover:text-white text-xs font-medium transition-all"
          >
            {savedSuccess ? (
              <Check className="w-3.5 h-3.5 text-[#54cf88]" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            <span>{savedSuccess ? 'Saved' : 'Save'}</span>
          </button>

          <button
            onClick={() => window.print()}
            title="Print Preview"
            className="p-1.5 rounded-xl border border-[#262832] bg-[#111216] text-[#8a8d98] hover:text-white transition-all"
          >
            <Printer className="w-4 h-4" />
          </button>

          {/* Golden Yellow Download PDF Button */}
          <button
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-bold text-xs shadow-md shadow-none active:scale-95 transition-all"
          >
            <Download className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{isDownloading ? 'Exporting...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>

      {/* Split Layout: Inputs on Left, Document Preview on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Clean Simple Inputs */}
        <div className="no-print lg:col-span-5 space-y-4">
          <div className="bg-[#16171c] border border-[#202229] rounded-2xl p-5 space-y-3.5 text-xs">
            {/* Step 1: Link Application */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Select Tracked Job
              </label>
              <select
                value={selectedAppId}
                onChange={(e) => handleSelectApplication(e.target.value)}
                className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              >
                <option value="">-- Choose or type company below --</option>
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
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => {
                    setCompany(e.target.value);
                    setLetterData((prev) => ({ ...prev, company: e.target.value }));
                  }}
                  className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                  Role Title
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => {
                    setRole(e.target.value);
                    setLetterData((prev) => ({ ...prev, role: e.target.value }));
                  }}
                  className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
                />
              </div>
            </div>

            {/* Recipient info */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                  Recipient Name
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
                  className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                  Recipient Title
                </label>
                <input
                  type="text"
                  value={recipientTitle}
                  onChange={(e) => {
                    setRecipientTitle(e.target.value);
                    setLetterData((prev) => ({ ...prev, recipientTitle: e.target.value }));
                  }}
                  className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
                />
              </div>
            </div>

            {/* Date Picker */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e] mb-1">
                Letter Date
              </label>
              <input
                type="date"
                value={letterDate}
                onChange={(e) => {
                  setLetterDate(e.target.value);
                  setLetterData((prev) => ({
                    ...prev,
                    date: formatDisplayDate(e.target.value),
                  }));
                }}
                className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
            </div>

            {/* Paste JD Textarea */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6c707e]">
                  Job Description (Paste JD Here)
                </label>
                <span className="text-[10px] text-[#555866]">
                  {jobDescription.length} characters
                </span>
              </div>
              <textarea
                rows={6}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the requirements and description from the career page..."
                className="w-full px-3 py-2 bg-[#111216] border border-[#202229] rounded-xl text-white placeholder-[#555866] focus:outline-none focus:border-zinc-500 font-mono text-[11px]"
              />
            </div>

            {/* Golden Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !company || !role}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-extrabold text-xs shadow-md shadow-none active:scale-[0.98] transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 stroke-[2.5]" />
              <span>
                {isGenerating
                  ? 'Analyzing JD & Tailoring Template...'
                  : 'Generate Cover Letter From Template'}
              </span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: The Preserved Template Document Preview */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full overflow-x-auto flex justify-center p-3 sm:p-5 bg-[#111216] rounded-2xl border border-[#202229]">
            <div
              ref={letterRef}
              id="cover-letter-document"
              className="print-container no-invert bg-white text-slate-900 shadow-2xl relative"
              style={{
                width: '100%',
                maxWidth: '680px',
                minHeight: '880px',
                padding: '42px 46px 42px 46px',
                fontFamily:
                  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
                color: '#1f2937',
                fontSize: '13px',
                lineHeight: '1.55',
              }}
            >
              {/* TOP ACCENT LINE (Preset Template Design) */}
              <div
                style={{
                  height: '4px',
                  backgroundColor: '#2b4c7e',
                  width: '100%',
                  marginBottom: '26px',
                  borderRadius: '2px',
                }}
              />

              {/* HEADER: Large Name on Left, Contact on Right */}
              <div className="flex items-start justify-between gap-4 pb-6 mb-4">
                <div>
                  <div
                    style={{
                      color: '#2b4c7e',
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
                      color: '#2b4c7e',
                      fontSize: '20px',
                      fontWeight: '700',
                      letterSpacing: '-0.015em',
                      marginTop: '2px',
                    }}
                  >
                    {letterData.titleSuffix}
                  </div>
                </div>

                <div
                  style={{
                    textAlign: 'right',
                    fontSize: '11.5px',
                    color: '#4b5563',
                    lineHeight: '1.45',
                  }}
                >
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      setLetterData((prev) => ({
                        ...prev,
                        senderAddress: e.currentTarget.innerText,
                      }))
                    }
                  >
                    {letterData.senderAddress || userProfile.address || 'City, Country'}
                  </div>
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      setLetterData((prev) => ({
                        ...prev,
                        senderEmail: e.currentTarget.innerText,
                      }))
                    }
                  >
                    {letterData.senderEmail || userProfile.email || 'email@example.com'}
                  </div>
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      setLetterData((prev) => ({
                        ...prev,
                        senderPhone: e.currentTarget.innerText,
                      }))
                    }
                  >
                    {letterData.senderPhone || userProfile.phone || '+91 00000 00000'}
                  </div>
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      setLetterData((prev) => ({
                        ...prev,
                        senderWebsite: e.currentTarget.innerText,
                      }))
                    }
                  >
                    {letterData.senderWebsite || userProfile.website || 'https://yourportfolio.com'}
                  </div>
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

              {/* BODY: INTRO */}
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

              {/* BODY: PARAGRAPH 1 */}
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

              {/* ACHIEVEMENT BULLETS TAILORED TO JD */}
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
                        color: '#2b4c7e',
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

              {/* BODY: PARAGRAPH 2 */}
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

              {/* CLOSING PARAGRAPH */}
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

              {/* SIGN-OFF */}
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
