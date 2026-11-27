'use client';

import React, { useState, useEffect } from 'react';
import { Application, ApplicationStatus, CoverLetterData, UserProfile } from '@/types';
import {
  getStoredApplications,
  saveStoredApplications,
  getStoredCoverLetters,
  saveStoredCoverLetters,
  getStoredUserProfile,
  saveStoredUserProfile,
  getStoredResumes,
  saveStoredResumes,
  ResumeItem,
  DEFAULT_USER_PROFILE,
  INITIAL_APPLICATIONS,
  DEFAULT_RESUMES,
} from '@/lib/storage';
import { Sidebar } from '@/components/Sidebar';
import { TopHeader } from '@/components/TopHeader';
import { PeriodTracker } from '@/components/PeriodTracker';
import { ApplicationsTable } from '@/components/ApplicationsTable';
import { ActivityPage } from '@/components/ActivityPage';
import { ResumeVaultPage } from '@/components/ResumeVaultPage';
import { JobVault } from '@/components/JobVault';
import { CoverLetterStudio } from '@/components/CoverLetterStudio';
import { AddApplicationModal } from '@/components/AddApplicationModal';
import { ProfileViewModal } from '@/components/ProfileViewModal';
import { ProfileModal } from '@/components/ProfileModal';
import { ApplicationDetailsModal } from '@/components/ApplicationDetailsModal';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
  const [coverLetters, setCoverLetters] = useState<CoverLetterData[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [resumes, setResumes] = useState<ResumeItem[]>(DEFAULT_RESUMES);

  const [activeTab, setActiveTab] = useState<'tracker' | 'activity' | 'resumes' | 'cover-letter' | 'vault'>('tracker');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState<Application | null>(null);
  const [inspectingApplication, setInspectingApplication] = useState<Application | null>(null);
  const [isProfileViewOpen, setIsProfileViewOpen] = useState(false);
  const [isProfileEditOpen, setIsProfileEditOpen] = useState(false);
  const [selectedAppForLetter, setSelectedAppForLetter] = useState<Application | null>(null);

  useEffect(() => {
    setApplications(getStoredApplications());
    setCoverLetters(getStoredCoverLetters());
    setUserProfile(getStoredUserProfile());
    setResumes(getStoredResumes());
    setMounted(true);
  }, []);

  const updateApplications = (newApps: Application[]) => {
    setApplications(newApps);
    saveStoredApplications(newApps);
  };

  const updateCoverLetters = (newLetters: CoverLetterData[]) => {
    setCoverLetters(newLetters);
    saveStoredCoverLetters(newLetters);
  };

  const updateUserProfile = (newProfile: UserProfile) => {
    setUserProfile(newProfile);
    saveStoredUserProfile(newProfile);
  };

  const updateResumes = (newResumes: ResumeItem[]) => {
    setResumes(newResumes);
    saveStoredResumes(newResumes);
  };

  const handleUpdateStatus = (id: string, newStatus: ApplicationStatus) => {
    const updated = applications.map((app) =>
      app.id === id
        ? { ...app, status: newStatus, updatedAt: new Date().toISOString() }
        : app
    );
    updateApplications(updated);
    if (inspectingApplication && inspectingApplication.id === id) {
      setInspectingApplication({
        ...inspectingApplication,
        status: newStatus,
        updatedAt: new Date().toISOString(),
      });
    }
  };

  // Update which resume is attached to which company
  const handleUpdateAppResume = (appId: string, resumeVersion: string) => {
    const updated = applications.map((app) =>
      app.id === appId
        ? { ...app, resumeVersion, updatedAt: new Date().toISOString() }
        : app
    );
    updateApplications(updated);
  };

  // Add new resume version
  const handleAddResumeVersion = (newResume: ResumeItem) => {
    updateResumes([...resumes, newResume]);
  };

  const handleSaveApplication = (
    data: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>
  ) => {
    if (editingApplication) {
      const updated = applications.map((app) =>
        app.id === editingApplication.id
          ? {
              ...app,
              ...data,
              updatedAt: new Date().toISOString(),
            }
          : app
      );
      updateApplications(updated);
      setEditingApplication(null);
    } else {
      const newApp: Application = {
        id: `app-${Date.now()}`,
        ...data,
        resumeVersion: resumes[0]?.name || 'Full Stack Engineer Resume',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      updateApplications([newApp, ...applications]);
    }
  };

  const handleSaveAndGenerate = (
    data: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>
  ) => {
    const newApp: Application = {
      id: `app-${Date.now()}`,
      ...data,
      resumeVersion: resumes[0]?.name || 'Full Stack Engineer Resume',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    updateApplications([newApp, ...applications]);
    setSelectedAppForLetter(newApp);
    setActiveTab('cover-letter');
  };

  const handleDeleteApplication = (id: string) => {
    if (confirm('Are you sure you want to remove this application record?')) {
      const updated = applications.filter((app) => app.id !== id);
      updateApplications(updated);
      if (inspectingApplication?.id === id) {
        setInspectingApplication(null);
      }
    }
  };

  const handleOpenStudioForApp = (app: Application) => {
    setSelectedAppForLetter(app);
    setActiveTab('cover-letter');
  };

  const handleSaveCoverLetter = (letter: CoverLetterData) => {
    const existingIndex = coverLetters.findIndex((l) => l.id === letter.id);
    if (existingIndex >= 0) {
      const updated = [...coverLetters];
      updated[existingIndex] = letter;
      updateCoverLetters(updated);
    } else {
      updateCoverLetters([letter, ...coverLetters]);
    }
  };

  const handleLinkLetterToApp = (appId: string, letterId: string) => {
    const updated = applications.map((app) =>
      app.id === appId
        ? { ...app, coverLetterId: letterId, updatedAt: new Date().toISOString() }
        : app
    );
    updateApplications(updated);
  };

  const handleExportData = () => {
    const backup = {
      version: '1.1',
      exportedAt: new Date().toISOString(),
      applications,
      coverLetters,
      userProfile,
      resumes,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Atheo_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.applications && Array.isArray(parsed.applications)) {
          updateApplications(parsed.applications);
        }
        if (parsed.coverLetters && Array.isArray(parsed.coverLetters)) {
          updateCoverLetters(parsed.coverLetters);
        }
        if (parsed.userProfile) {
          updateUserProfile(parsed.userProfile);
        }
        if (parsed.resumes && Array.isArray(parsed.resumes)) {
          updateResumes(parsed.resumes);
        }
        alert('Data successfully restored!');
      } catch (err) {
        alert('Invalid JSON file format.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#0c0d11] flex items-center justify-center text-[#8a8d98] text-sm">
        Loading Atheo...
      </div>
    );
  }

  const getPageTitle = () => {
    switch (activeTab) {
      case 'tracker':
        return 'Job Tracker';
      case 'activity':
        return 'Weekly Activity & Trends';
      case 'resumes':
        return 'Resume & CV Vault';
      case 'cover-letter':
        return 'Cover Letter Studio';
      case 'vault':
        return 'Job Link Vault';
      default:
        return 'Job Tracker';
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0d11] text-[#ededed] flex">
      {/* Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenProfileViewModal={() => setIsProfileViewOpen(true)}
        onOpenProfileEditModal={() => setIsProfileEditOpen(true)}
        totalApplications={applications.length}
        userProfile={userProfile}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <TopHeader
          title={getPageTitle()}
          onOpenAddModal={() => {
            setEditingApplication(null);
            setIsAddModalOpen(true);
          }}
          onExportData={handleExportData}
          onImportData={handleImportData}
        />

        {/* Dynamic Pages */}
        <main className="flex-1 p-6 space-y-6 max-w-7xl w-full mx-auto">
          {/* TAB 1: Main Job Tracker Dashboard */}
          {activeTab === 'tracker' && (
            <>
              {/* Tracker: How many applications made Today / Whole Week / Whole Month */}
              <PeriodTracker applications={applications} />

              {/* Applications Table */}
              <ApplicationsTable
                applications={applications}
                onUpdateStatus={handleUpdateStatus}
                onEditApplication={(app) => {
                  setEditingApplication(app);
                  setIsAddModalOpen(true);
                }}
                onDeleteApplication={handleDeleteApplication}
                onGenerateCoverLetter={handleOpenStudioForApp}
                onViewDetails={(app) => setInspectingApplication(app)}
              />
            </>
          )}

          {/* TAB 2: Weekly Activity & Trends */}
          {activeTab === 'activity' && (
            <ActivityPage
              applications={applications}
              onViewDetails={(app) => setInspectingApplication(app)}
            />
          )}

          {/* TAB 3: Resume & CV Vault (Company Tracker & PDF Download) */}
          {activeTab === 'resumes' && (
            <ResumeVaultPage
              applications={applications}
              resumes={resumes}
              userProfile={userProfile}
              onUpdateAppResume={handleUpdateAppResume}
              onAddResumeVersion={handleAddResumeVersion}
            />
          )}

          {/* TAB 4: Cover Letter Studio Tab */}
          {activeTab === 'cover-letter' && (
            <CoverLetterStudio
              applications={applications}
              selectedAppForLetter={selectedAppForLetter}
              userProfile={userProfile}
              onSaveCoverLetter={handleSaveCoverLetter}
              onLinkLetterToApplication={handleLinkLetterToApp}
            />
          )}

          {/* TAB 5: Job Link Vault Tab */}
          {activeTab === 'vault' && (
            <JobVault
              applications={applications}
              onOpenAddModal={() => {
                setEditingApplication(null);
                setIsAddModalOpen(true);
              }}
              onGenerateCoverLetter={handleOpenStudioForApp}
            />
          )}
        </main>
      </div>

      {/* Add / Edit Application Modal */}
      <AddApplicationModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingApplication(null);
        }}
        onSave={handleSaveApplication}
        onSaveAndGenerate={handleSaveAndGenerate}
        initialData={editingApplication}
      />

      {/* Inspect Application Details Modal */}
      <ApplicationDetailsModal
        application={inspectingApplication}
        onClose={() => setInspectingApplication(null)}
        onEdit={(app) => {
          setEditingApplication(app);
          setIsAddModalOpen(true);
        }}
        onDelete={handleDeleteApplication}
        onUpdateStatus={handleUpdateStatus}
        onGenerateCoverLetter={handleOpenStudioForApp}
      />

      {/* Read-Only Profile View Modal (Triggered by clicking Profile in sidebar) */}
      <ProfileViewModal
        isOpen={isProfileViewOpen}
        onClose={() => setIsProfileViewOpen(false)}
        profile={userProfile}
        onOpenEdit={() => setIsProfileEditOpen(true)}
      />

      {/* Edit Profile Modal (Triggered by clicking user name at bottom of sidebar) */}
      <ProfileModal
        isOpen={isProfileEditOpen}
        onClose={() => setIsProfileEditOpen(false)}
        profile={userProfile}
        onSaveProfile={updateUserProfile}
      />
    </div>
  );
}
