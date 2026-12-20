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
import { LandingPage } from '@/components/LandingPage';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { TopHeader } from '@/components/TopHeader';
import { PeriodTracker } from '@/components/PeriodTracker';
import { ApplicationsTable } from '@/components/ApplicationsTable';
import { CompanyStageTracker } from '@/components/CompanyStageTracker';
import { JobsPage } from '@/components/JobsPage';
import { AtheoOverviewPage } from '@/components/AtheoOverviewPage';
import { ResumeVaultPage } from '@/components/ResumeVaultPage';
import { CoverLetterStudio } from '@/components/CoverLetterStudio';
import { AddApplicationModal } from '@/components/AddApplicationModal';
import { ProfileViewModal } from '@/components/ProfileViewModal';
import { ProfileModal } from '@/components/ProfileModal';
import { ApplicationDetailsModal } from '@/components/ApplicationDetailsModal';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
  const [coverLetters, setCoverLetters] = useState<CoverLetterData[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [resumes, setResumes] = useState<ResumeItem[]>(DEFAULT_RESUMES);

  const [activeTab, setActiveTab] = useState<'landing' | 'tracker' | 'jobs' | 'resumes' | 'cover-letter'>('tracker');
  const [trackerView, setTrackerView] = useState<'board' | 'table'>('board');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState<Application | null>(null);
  const [inspectingApplication, setInspectingApplication] = useState<Application | null>(null);
  const [isProfileViewOpen, setIsProfileViewOpen] = useState(false);
  const [isProfileEditOpen, setIsProfileEditOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedAppForLetter, setSelectedAppForLetter] = useState<Application | null>(null);

  const syncFromSupabase = async (uid: string) => {
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const { data, error } = await supabase
        .from('user_workspace')
        .select('*')
        .eq('user_id', uid)
        .maybeSingle();

      if (error) {
        console.warn('Supabase workspace fetch error:', error.message);
        return;
      }

      if (data) {
        if (Array.isArray(data.applications)) {
          setApplications(data.applications);
          saveStoredApplications(data.applications);
        }
        if (Array.isArray(data.resumes)) {
          setResumes(data.resumes);
          saveStoredResumes(data.resumes);
        }
        if (Array.isArray(data.cover_letters)) {
          setCoverLetters(data.cover_letters);
          saveStoredCoverLetters(data.cover_letters);
        }
        if (data.profile && Object.keys(data.profile).length > 0) {
          setUserProfile(data.profile);
          saveStoredUserProfile(data.profile);
        }
      } else {
        // First time syncing: seed Supabase with current local data
        await supabase.from('user_workspace').upsert({
          user_id: uid,
          applications: getStoredApplications(),
          resumes: getStoredResumes(),
          cover_letters: getStoredCoverLetters(),
          profile: getStoredUserProfile(),
          updated_at: new Date().toISOString(),
        });
      }
    } catch (err) {
      console.warn('Supabase sync failed:', err);
    }
  };

  const pushToSupabase = async (
    uid: string | null,
    patch: Partial<{
      applications: Application[];
      resumes: ResumeItem[];
      cover_letters: CoverLetterData[];
      profile: UserProfile;
    }>
  ) => {
    if (!uid || !isSupabaseConfigured || !supabase) return;
    try {
      await supabase.from('user_workspace').upsert({
        user_id: uid,
        ...patch,
        updated_at: new Date().toISOString(),
      });
    } catch (err) {
      console.warn('Supabase push failed:', err);
    }
  };

  useEffect(() => {
    setApplications(getStoredApplications());
    setCoverLetters(getStoredCoverLetters());
    setUserProfile(getStoredUserProfile());
    setResumes(getStoredResumes());
    if (localStorage.getItem('atheo_auth_v1') === 'true') {
      setIsAuthenticated(true);
    }
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data }) => {
        if (data.session?.user) {
          setIsAuthenticated(true);
          setUserId(data.session.user.id);
          syncFromSupabase(data.session.user.id);
        }
      });
    }
    setMounted(true);
  }, []);

  const handleAuthenticated = (email: string, name?: string) => {
    localStorage.setItem('atheo_auth_v1', 'true');
    if (name || email !== 'guest@atheo.app') {
      updateUserProfile({
        ...userProfile,
        ...(name ? { fullName: name } : {}),
        ...(email !== 'guest@atheo.app' ? { email } : {}),
      });
    }
    setIsAuthenticated(true);
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data }) => {
        if (data.session?.user) {
          setUserId(data.session.user.id);
          syncFromSupabase(data.session.user.id);
        }
      });
    }
  };

  const handleSignOut = async () => {
    localStorage.removeItem('atheo_auth_v1');
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUserId(null);
    setIsAuthenticated(false);
  };

  const updateApplications = (newApps: Application[]) => {
    setApplications(newApps);
    saveStoredApplications(newApps);
    pushToSupabase(userId, { applications: newApps });
  };

  const updateCoverLetters = (newLetters: CoverLetterData[]) => {
    setCoverLetters(newLetters);
    saveStoredCoverLetters(newLetters);
    pushToSupabase(userId, { cover_letters: newLetters });
  };

  const updateUserProfile = (newProfile: UserProfile) => {
    setUserProfile(newProfile);
    saveStoredUserProfile(newProfile);
    pushToSupabase(userId, { profile: newProfile });
  };

  const updateResumes = (newResumes: ResumeItem[]) => {
    setResumes(newResumes);
    saveStoredResumes(newResumes);
    pushToSupabase(userId, { resumes: newResumes });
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

  // Delete resume version
  const handleDeleteResumeVersion = (id: string) => {
    updateResumes(resumes.filter((r) => r.id !== id));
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
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center text-zinc-400 text-sm">
        Loading Atheo...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LandingPage onAuthenticated={handleAuthenticated} />;
  }

  const getPageTitle = () => {
    switch (activeTab) {
      case 'landing':
        return 'Atheo';
      case 'tracker':
        return 'Job Tracker';
      case 'jobs':
        return 'Jobs';
      case 'resumes':
        return 'Resume & CV Vault';
      case 'cover-letter':
        return 'Cover Letter Studio';
      default:
        return 'Job Tracker';
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col">
      {/* Floating Top Center Navbar */}
      <TopHeader
        title={getPageTitle()}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalApplications={applications.length}
        onOpenProfileViewModal={() => setIsProfileViewOpen(true)}
        onOpenProfileEditModal={() => setIsProfileEditOpen(true)}
        onSignOut={handleSignOut}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onOpenAddModal={() => {
          setEditingApplication(null);
          setIsAddModalOpen(true);
        }}
        onExportData={handleExportData}
        onImportData={handleImportData}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Dynamic Pages */}
        <main className="flex-1 p-3 sm:p-5 space-y-4 max-w-7xl w-full mx-auto">
          {/* TAB: Atheo Landing / Overview */}
          {activeTab === 'landing' && (
            <AtheoOverviewPage
              onNavigate={setActiveTab}
              onOpenAddModal={() => {
                setEditingApplication(null);
                setIsAddModalOpen(true);
              }}
            />
          )}

          {/* TAB 1: Main Job Tracker Dashboard */}
          {activeTab === 'tracker' && (
            <>
              {/* View Switcher: Board / Table */}
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-zinc-100">
                  Company Status Tracker
                </h2>
                <div className="inline-flex items-center p-1 rounded-full bg-zinc-900 border border-zinc-800">
                  <button
                    onClick={() => setTrackerView('board')}
                    className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors ${
                      trackerView === 'board'
                        ? 'bg-zinc-100 text-zinc-950'
                        : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    Stages
                  </button>
                  <button
                    onClick={() => setTrackerView('table')}
                    className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors ${
                      trackerView === 'table'
                        ? 'bg-zinc-100 text-zinc-950'
                        : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    Table
                  </button>
                </div>
              </div>

              {trackerView === 'board' ? (
                <CompanyStageTracker
                  applications={applications}
                  onUpdateStatus={handleUpdateStatus}
                  onDeleteApplication={handleDeleteApplication}
                  onViewDetails={(app) => setInspectingApplication(app)}
                />
              ) : (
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
              )}
            </>
          )}

          {/* TAB: Jobs Directory */}
          {activeTab === 'jobs' && (
            <JobsPage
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
              onDeleteResumeVersion={handleDeleteResumeVersion}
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
