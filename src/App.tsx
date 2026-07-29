import React, { useState, useEffect } from 'react';
import {
  JobPost,
  MockTestCategory,
  PreviousYearPaper,
  LatestUpdate,
  JobCategory,
  AdConfig,
  SiteSettings
} from './types';
import { HeaderNav } from './components/HeaderNav';
import { LatestUpdatesBar } from './components/LatestUpdatesBar';
import { AdBanner } from './components/AdBanner';
import { CategoryQuickLinks } from './components/CategoryQuickLinks';
import { CentralJobsSection } from './components/CentralJobsSection';
import { WestBengalJobsSection } from './components/WestBengalJobsSection';
import { PdfSection } from './components/PdfSection';
import { JobDetailModal } from './components/JobDetailModal';
import { ExamPdfModal } from './components/ExamPdfModal';
import { AdminPanelModal } from './components/AdminPanelModal';
import { SearchModal } from './components/SearchModal';
import { PolicyModal, PolicyType } from './components/PolicyModal';
import { Footer } from './components/Footer';

// Fallback initial data in case API is loading
import {
  initialJobs,
  initialLatestUpdates,
  initialCategories,
  initialMockTestCategories,
  initialPreviousYearPapers,
  initialAdConfigs,
  initialSettings
} from './data/initialData';

export default function App() {
  const [jobs, setJobs] = useState<JobPost[]>(initialJobs);
  const [latestUpdates, setLatestUpdates] = useState<LatestUpdate[]>(initialLatestUpdates);
  const [categories, setCategories] = useState<JobCategory[]>(initialCategories);
  const [mockTestCategories, setMockTestCategories] = useState<MockTestCategory[]>(initialMockTestCategories);
  const [previousYearPapers, setPreviousYearPapers] = useState<PreviousYearPaper[]>(initialPreviousYearPapers);
  const [adConfigs, setAdConfigs] = useState<AdConfig[]>(initialAdConfigs);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);

  // Active Category Filter
  const [activeFilterKey, setActiveFilterKey] = useState<string>('all');

  // Modals state
  const [selectedJob, setSelectedJob] = useState<JobPost | null>(null);
  const [selectedMockCategory, setSelectedMockCategory] = useState<MockTestCategory | null>(null);
  const [selectedPreviousPaper, setSelectedPreviousPaper] = useState<PreviousYearPaper | null>(null);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyType | null>(null);

  // Fetch full state from backend on mount
  useEffect(() => {
    fetch('/api/state')
      .then((res) => {
        if (!res.ok) throw new Error('API offline');
        return res.json();
      })
      .then((data) => {
        if (data.jobs) setJobs(data.jobs);
        if (data.latestUpdates) setLatestUpdates(data.latestUpdates);
        if (data.categories) setCategories(data.categories);
        if (data.mockTestCategories) setMockTestCategories(data.mockTestCategories);
        if (data.previousYearPapers) setPreviousYearPapers(data.previousYearPapers);
        if (data.adConfigs) setAdConfigs(data.adConfigs);
        if (data.settings) setSettings(data.settings);
      })
      .catch((err) => {
        console.warn('Using local fallback state:', err);
      });
  }, []);

  // Filter jobs logic
  const filteredJobs = jobs.filter((j) => {
    if (activeFilterKey === 'all') return true;
    if (activeFilterKey === 'central') return j.category === 'central';
    if (activeFilterKey === 'west-bengal') return j.category === 'west-bengal';
    if (activeFilterKey === 'wb-police') return j.categoryTag.toLowerCase().includes('police') && j.category === 'west-bengal';
    if (activeFilterKey === 'delhi-police') return j.categoryTag.toLowerCase().includes('delhi');
    if (activeFilterKey === 'ssc-railway' || activeFilterKey === 'railway') return j.categoryTag.toLowerCase().includes('railway') || j.categoryTag.toLowerCase().includes('ssc');
    if (activeFilterKey === 'tet') return j.categoryTag.toLowerCase().includes('tet');
    if (activeFilterKey === 'psc') return j.categoryTag.toLowerCase().includes('psc');
    return true;
  });

  // Latest Update click handler
  const handleSelectUpdate = (update: LatestUpdate) => {
    if (update.targetJobId) {
      const found = jobs.find((j) => j.id === update.targetJobId);
      if (found) {
        setSelectedJob(found);
        return;
      }
    }
    // Search default title if no targetJobId
    const foundByTitle = jobs.find((j) => j.title.toLowerCase().includes(update.title.toLowerCase().split('—')[0].trim()));
    if (foundByTitle) {
      setSelectedJob(foundByTitle);
    } else {
      setIsSearchOpen(true);
    }
  };

  // Scroll helper to PDF section
  const scrollToPdfSection = () => {
    setActiveFilterKey('pdf-all');
    const el = document.getElementById('section-pdf-download');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPreviousPaper = () => {
    setActiveFilterKey('pyp');
    const el = document.getElementById('section-pdf-download');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Admin Actions with Server Synchronization
  const handleSaveJob = async (jobData: Partial<JobPost>) => {
    const isEdit = jobs.some((j) => j.id === jobData.id);
    const method = isEdit ? 'PUT' : 'POST';
    const url = isEdit ? `/api/jobs/${jobData.id}` : '/api/jobs';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobData)
      });
      if (res.ok) {
        const saved = await res.json();
        if (isEdit) {
          setJobs(jobs.map((j) => (j.id === saved.id ? saved : j)));
        } else {
          setJobs([saved, ...jobs]);
        }
      }
    } catch (err) {
      console.error('Failed to save job:', err);
    }
  };

  const handleDeleteJob = async (id: string) => {
    try {
      const res = await fetch(`/api/jobs/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setJobs(jobs.filter((j) => j.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete job:', err);
    }
  };

  const handleSaveLatestUpdate = async (updateData: Partial<LatestUpdate>) => {
    try {
      const res = await fetch('/api/latest-updates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      });
      if (res.ok) {
        const saved = await res.json();
        setLatestUpdates([saved, ...latestUpdates]);
      }
    } catch (err) {
      console.error('Failed to save update:', err);
    }
  };

  const handleDeleteLatestUpdate = async (id: string) => {
    try {
      const res = await fetch(`/api/latest-updates/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setLatestUpdates(latestUpdates.filter((u) => u.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete update:', err);
    }
  };

  const handleSaveMockTestCategory = async (catData: Partial<MockTestCategory>) => {
    try {
      const res = await fetch('/api/mock-tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(catData)
      });
      if (res.ok) {
        const saved = await res.json();
        setMockTestCategories([...mockTestCategories, saved]);
      }
    } catch (err) {
      console.error('Failed to save mock category:', err);
    }
  };

  const handleDeleteMockTestCategory = async (id: string) => {
    try {
      const res = await fetch(`/api/mock-tests/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setMockTestCategories(mockTestCategories.filter((m) => m.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete mock category:', err);
    }
  };

  const handleSavePreviousPaper = async (paperData: Partial<PreviousYearPaper>) => {
    try {
      const res = await fetch('/api/previous-papers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paperData)
      });
      if (res.ok) {
        const saved = await res.json();
        setPreviousYearPapers([...previousYearPapers, saved]);
      }
    } catch (err) {
      console.error('Failed to save paper:', err);
    }
  };

  const handleDeletePreviousPaper = async (id: string) => {
    try {
      const res = await fetch(`/api/previous-papers/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setPreviousYearPapers(previousYearPapers.filter((p) => p.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete paper:', err);
    }
  };

  const handleSaveAdConfigs = async (newAds: AdConfig[]) => {
    try {
      const res = await fetch('/api/ads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAds)
      });
      if (res.ok) {
        const saved = await res.json();
        setAdConfigs(saved);
        alert('AdSense settings updated!');
      }
    } catch (err) {
      console.error('Failed to save ads:', err);
    }
  };

  const handleSaveSettings = async (newSettings: SiteSettings) => {
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings)
      });
      if (res.ok) {
        const saved = await res.json();
        setSettings(saved);
        alert('SEO & Site Settings updated!');
      }
    } catch (err) {
      console.error('Failed to save settings:', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased flex flex-col selection:bg-amber-300 selection:text-slate-950">
      {/* HEADER & NAVIGATION */}
      <HeaderNav
        onSearchOpen={() => setIsSearchOpen(true)}
        onAdminOpen={() => setIsAdminOpen(true)}
        onCategoryClick={(key) => setActiveFilterKey(key)}
        onPdfSectionClick={scrollToPdfSection}
        onPreviousPaperClick={scrollToPreviousPaper}
        activeFilter={activeFilterKey}
      />

      {/* MAIN CONTENT WRAPPER */}
      <main className="flex-1 space-y-2">
        {/* JOB CATEGORY QUICK LINKS (4-col desktop / 2-col mobile grid) */}
        <CategoryQuickLinks
          categories={categories}
          onSelectCategory={(cat) => setActiveFilterKey(cat.filterKey)}
          activeFilterKey={activeFilterKey}
        />

        {/* CENTRAL GOVERNMENT JOBS SECTION */}
        {(activeFilterKey === 'all' || activeFilterKey === 'central' || activeFilterKey === 'delhi-police' || activeFilterKey === 'ssc-railway') && (
          <CentralJobsSection jobs={filteredJobs} onSelectJob={(job) => setSelectedJob(job)} />
        )}

        {/* WEST BENGAL JOBS SECTION */}
        {(activeFilterKey === 'all' || activeFilterKey === 'west-bengal' || activeFilterKey === 'wb-police' || activeFilterKey === 'tet' || activeFilterKey === 'psc') && (
          <WestBengalJobsSection jobs={filteredJobs} onSelectJob={(job) => setSelectedJob(job)} />
        )}

        {/* PDF DOWNLOAD SECTION */}
        <PdfSection
          mockTestCategories={mockTestCategories}
          previousYearPapers={previousYearPapers}
          onSelectMockTestCategory={(cat) => setSelectedMockCategory(cat)}
          onSelectPreviousPaper={(paper) => setSelectedPreviousPaper(paper)}
        />
      </main>

      {/* FOOTER */}
      <Footer onOpenPolicy={(type) => setActivePolicy(type)} />

      {/* MODALS */}
      {/* 1. Job Details Modal */}
      <JobDetailModal job={selectedJob} onClose={() => setSelectedJob(null)} />

      {/* 2. Exam Mock Test / PYP PDF Modal */}
      <ExamPdfModal
        mockCategory={selectedMockCategory}
        previousPaper={selectedPreviousPaper}
        onClose={() => {
          setSelectedMockCategory(null);
          setSelectedPreviousPaper(null);
        }}
      />

      {/* 3. Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        jobs={jobs}
        mockCategories={mockTestCategories}
        previousPapers={previousYearPapers}
        onSelectJob={(job) => setSelectedJob(job)}
        onSelectMockCategory={(cat) => setSelectedMockCategory(cat)}
        onSelectPreviousPaper={(paper) => setSelectedPreviousPaper(paper)}
      />

      {/* 4. Admin Panel Modal */}
      <AdminPanelModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        jobs={jobs}
        latestUpdates={latestUpdates}
        mockTestCategories={mockTestCategories}
        previousYearPapers={previousYearPapers}
        adConfigs={adConfigs}
        settings={settings}
        categories={categories}
        onSaveJob={handleSaveJob}
        onDeleteJob={handleDeleteJob}
        onSaveLatestUpdate={handleSaveLatestUpdate}
        onDeleteLatestUpdate={handleDeleteLatestUpdate}
        onSaveMockTestCategory={handleSaveMockTestCategory}
        onDeleteMockTestCategory={handleDeleteMockTestCategory}
        onSavePreviousPaper={handleSavePreviousPaper}
        onDeletePreviousPaper={handleDeletePreviousPaper}
        onSaveAdConfigs={handleSaveAdConfigs}
        onSaveSettings={handleSaveSettings}
      />

      {/* 5. Policy Pages Modal */}
      <PolicyModal policyType={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}
