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
  DEFAULT_USER_PROFILE,
  INITIAL_APPLICATIONS,
} from '@/lib/storage';
import { Navbar } from '@/components/Navbar';
import { StatsCards } from '@/components/StatsCards';
import { ActivityChart } from '@/components/ActivityChart';
import { ApplicationsTable } from '@/components/ApplicationsTable';
import { KanbanBoard } from '@/components/KanbanBoard';
import { JobVault } from '@/components/JobVault';
import { CoverLetterStudio } from '@/components/CoverLetterStudio';
import { AddApplicationModal } from '@/components/AddApplicationModal';
import { ProfileModal } from '@/components/ProfileModal';
import { ApplicationDetailsModal } from '@/components/ApplicationDetailsModal';
import { LayoutGrid, Table as TableIcon } from 'lucide-react';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
  const [coverLetters, setCoverLetters] = useState<CoverLetterData[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);

  const [activeTab, setActiveTab] = useState<'tracker' | 'cover-letter' | 'vault'>('tracker');
  const [viewMode, setViewMode] = useState<'table' | 'board'>('table');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState<Application | null>(null);
  const [inspectingApplication, setInspectingApplication] = useState<Application | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [selectedAppForLetter, setSelectedAppForLetter] = useState<Application | null>(null);

  // Load from local storage upon mount
  useEffect(() => {
    setApplications(getStoredApplications());
    setCoverLetters(getStoredCoverLetters());
    setUserProfile(getStoredUserProfile());
    setMounted(true);
  }, []);

  // Update storage whenever state changes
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

  // Status Updater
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

  // Add or Edit Application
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
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      updateApplications([newApp, ...applications]);
    }
  };

  // Save Application and directly transition to Cover Letter Studio
  const handleSaveAndGenerate = (
    data: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>
  ) => {
    const newApp: Application = {
      id: `app-${Date.now()}`,
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    updateApplications([newApp, ...applications]);
    setSelectedAppForLetter(newApp);
    setActiveTab('cover-letter');
  };

  // Delete Application
  const handleDeleteApplication = (id: string) => {
    if (confirm('Are you sure you want to remove this application record?')) {
      const updated = applications.filter((app) => app.id !== id);
      updateApplications(updated);
      if (inspectingApplication?.id === id) {
        setInspectingApplication(null);
      }
    }
  };

  // Open studio with specific application
  const handleOpenStudioForApp = (app: Application) => {
    setSelectedAppForLetter(app);
    setActiveTab('cover-letter');
  };

  // Save Cover Letter from Studio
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

  // Link Letter to an application
  const handleLinkLetterToApp = (appId: string, letterId: string) => {
    const updated = applications.map((app) =>
      app.id === appId
        ? { ...app, coverLetterId: letterId, updatedAt: new Date().toISOString() }
        : app
    );
    updateApplications(updated);
  };

  // Export JSON backup
  const handleExportData = () => {
    const backup = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      applications,
      coverLetters,
      userProfile,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Atheo_Career_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Import JSON backup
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
      <div className="min-h-screen bg-[#090d16] flex items-center justify-center text-slate-400 text-sm">
        Loading Atheo Career OS...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col selection:bg-indigo-500/30">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAddModal={() => {
          setEditingApplication(null);
          setIsAddModalOpen(true);
        }}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        totalApplications={applications.length}
        onExportData={handleExportData}
        onImportData={handleImportData}
      />

      {/* Main Workspace Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {activeTab === 'tracker' && (
          <div className="space-y-6">
            {/* Top Metric Cards (SpeedyApply & Patheo Style) */}
            <StatsCards applications={applications} />

            {/* Velocity & Pipeline Chart */}
            <ActivityChart applications={applications} />

            {/* View Mode Toggle & Section Title */}
            <div className="flex items-center justify-between pt-2">
              <div>
                <h2 className="text-base font-bold text-white tracking-tight">
                  Tracked Applications
                </h2>
                <p className="text-xs text-slate-400">
                  Manage off-campus submissions, interview stages, and direct links
                </p>
              </div>

              {/* View Switcher: Table vs Board */}
              <div className="flex items-center gap-1 bg-[#101726] p-1 rounded-xl border border-[#1f2b42]">
                <button
                  onClick={() => setViewMode('table')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    viewMode === 'table'
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <TableIcon className="w-3.5 h-3.5" />
                  <span>List</span>
                </button>
                <button
                  onClick={() => setViewMode('board')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    viewMode === 'board'
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Board</span>
                </button>
              </div>
            </div>

            {/* Render Table or Kanban View */}
            {viewMode === 'table' ? (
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
            ) : (
              <KanbanBoard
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
            )}
          </div>
        )}

        {/* Cover Letter Studio Tab */}
        {activeTab === 'cover-letter' && (
          <CoverLetterStudio
            applications={applications}
            selectedAppForLetter={selectedAppForLetter}
            userProfile={userProfile}
            onSaveCoverLetter={handleSaveCoverLetter}
            onLinkLetterToApplication={handleLinkLetterToApp}
          />
        )}

        {/* Job Link Vault Tab */}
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

      {/* User Profile & Master Template Modal */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profile={userProfile}
        onSaveProfile={updateUserProfile}
      />
    </div>
  );
}
