import React, { useState } from 'react';
import {
  JobPost,
  MockTestCategory,
  PreviousYearPaper,
  LatestUpdate,
  AdConfig,
  SiteSettings,
  JobCategory,
  MarqueeTickerItem,
  MediaLibraryItem,
  HomepageSectionConfig
} from '../types';
import { WordPressGutenbergJobEditor } from './WordPressGutenbergJobEditor';
import {
  Menu,
  X,
  Lock,
  Plus,
  Trash2,
  Edit3,
  CheckCircle,
  AlertCircle,
  FileText,
  Building2,
  MapPin,
  Settings,
  Flame,
  LayoutDashboard,
  Megaphone,
  Globe,
  Save,
  Search,
  Bell,
  User,
  Users,
  GraduationCap,
  Briefcase,
  Download,
  BarChart3,
  ChevronDown,
  BookOpen,
  Calendar,
  Layers,
  Sparkles,
  ArrowUpRight,
  Shield,
  Volume2,
  Folder,
  Monitor,
  DollarSign,
  Image,
  Database,
  Clock,
  LogOut,
  Radio,
  ExternalLink,
  Eye,
  Check,
  RefreshCw,
  Copy
} from 'lucide-react';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobs: JobPost[];
  latestUpdates: LatestUpdate[];
  mockTestCategories: MockTestCategory[];
  previousYearPapers: PreviousYearPaper[];
  adConfigs: AdConfig[];
  settings: SiteSettings;
  categories?: JobCategory[];
  onSaveJob: (job: Partial<JobPost>) => Promise<void>;
  onDeleteJob: (id: string) => Promise<void>;
  onSaveLatestUpdate: (update: Partial<LatestUpdate>) => Promise<void>;
  onDeleteLatestUpdate: (id: string) => Promise<void>;
  onSaveMockTestCategory: (cat: Partial<MockTestCategory>) => Promise<void>;
  onDeleteMockTestCategory: (id: string) => Promise<void>;
  onSavePreviousPaper: (paper: Partial<PreviousYearPaper>) => Promise<void>;
  onDeletePreviousPaper: (id: string) => Promise<void>;
  onSaveAdConfigs: (ads: AdConfig[]) => Promise<void>;
  onSaveSettings: (settings: SiteSettings) => Promise<void>;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  jobs,
  latestUpdates,
  mockTestCategories,
  previousYearPapers,
  adConfigs,
  settings,
  categories = [],
  onSaveJob,
  onDeleteJob,
  onSaveLatestUpdate,
  onDeleteLatestUpdate,
  onSaveMockTestCategory,
  onDeleteMockTestCategory,
  onSavePreviousPaper,
  onDeletePreviousPaper,
  onSaveAdConfigs,
  onSaveSettings
}) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState('');

  type TabType =
    | 'dashboard'
    | 'job-post-manager'
    | 'latest-updates-manager'
    | 'live-marquee-ticker'
    | 'job-category-manager'
    | 'mock-test-pdf-manager'
    | 'previous-year-paper-manager'
    | 'homepage-section-manager'
    | 'advertisement-manager'
    | 'media-pdf-library'
    | 'seo-manager'
    | 'site-settings'
    | 'admin-security'
    | 'users-roles'
    | 'backup-tools'
    | 'activity-log';

  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  // Deletion modal state
  const [deleteConfirm, setDeleteConfirm] = useState<{
    type: 'job' | 'update' | 'mock' | 'pyp';
    id: string;
    title: string;
  } | null>(null);

  // Form states
  const [editingJob, setEditingJob] = useState<Partial<JobPost> | null>(null);
  const [editingUpdate, setEditingUpdate] = useState<Partial<LatestUpdate> | null>(null);
  const [editingMockCat, setEditingMockCat] = useState<Partial<MockTestCategory> | null>(null);
  const [editingPYP, setEditingPYP] = useState<Partial<PreviousYearPaper> | null>(null);

  // Settings & Ad state forms
  const [siteSettingsForm, setSiteSettingsForm] = useState<SiteSettings>(settings);
  const [adConfigsForm, setAdConfigsForm] = useState<AdConfig[]>(adConfigs);

  // Initial Marquee Ticker state
  const [marqueeTickers, setMarqueeTickers] = useState<MarqueeTickerItem[]>([
    {
      id: 'ticker-1',
      lineLabel: 'LINE 1: কেন্দ্রীয় চাকরি',
      title: 'কেন্দ্রীয় সরকারের সকল পরীক্ষার মক টেস্ট পিডিএফ ও বিনামূল্যে ডাউনলোডের তথ্য...',
      linkUrl: 'https://wbmocktest.in/#central',
      active: true,
      colorType: 'blue'
    },
    {
      id: 'ticker-2',
      lineLabel: 'LINE 2: পশ্চিমবঙ্গ চাকরি',
      title: '31 নিয়োগ — ২৬,০০০ শূন্যপদে আবেদনের তারিখ ও বিস্তারিত খবর জানুন...',
      linkUrl: 'https://wbmocktest.in/#wb',
      active: true,
      colorType: 'green'
    },
    {
      id: 'ticker-3',
      lineLabel: 'LINE 3: মক টেস্ট PDF',
      title: 'Kolkata Police Head Constable Mock Test PDF বিনামূল্যে ডাউনলোড করুন...',
      linkUrl: 'https://wbmocktest.in/#mock',
      active: true,
      colorType: 'red'
    },
    {
      id: 'ticker-4',
      lineLabel: 'LINE 4: PREVIOUS YEAR',
      title: '2012 Solved Previous Year Paper PDF Download All Government Exams...',
      linkUrl: 'https://wbmocktest.in/#pyp',
      active: true,
      colorType: 'purple'
    }
  ]);

  // Initial Media Library state
  const [mediaLibrary, setMediaLibrary] = useState<MediaLibraryItem[]>([
    { id: 'm-1', name: 'kolkata-police-30-sets.pdf', url: 'https://wbmocktest.in/pdfs/kolkata-police-30-sets.pdf', fileType: 'pdf', fileSize: '4.2 MB', uploadDate: '2026-07-28' },
    { id: 'm-2', name: 'wb-panchayat-solved-2012.pdf', url: 'https://wbmocktest.in/pdfs/wb-panchayat-solved-2012.pdf', fileType: 'pdf', fileSize: '2.8 MB', uploadDate: '2026-07-27' },
    { id: 'm-3', name: 'rrb-ntpc-official-notice.pdf', url: 'https://wbmocktest.in/pdfs/rrb-ntpc-official-notice.pdf', fileType: 'pdf', fileSize: '1.5 MB', uploadDate: '2026-07-25' },
    { id: 'm-4', name: 'wbmocktest-logo-header.png', url: 'https://wbmocktest.in/logo.png', fileType: 'image', fileSize: '120 KB', uploadDate: '2026-07-20' }
  ]);

  // Initial Homepage Section config
  const [homepageConfig, setHomepageConfig] = useState<HomepageSectionConfig[]>([
    { id: 'sec-central', sectionTitle: 'কেন্দ্রীয় চাকরি', maxDisplayCount: 7, categoryFilter: 'central', showOnlyNewBadge: false },
    { id: 'sec-wb', sectionTitle: 'পশ্চিমবঙ্গ চাকরি', maxDisplayCount: 7, categoryFilter: 'west-bengal', showOnlyNewBadge: false }
  ]);

  // Admin Activity Audit Log
  const [auditLogs, setAuditLogs] = useState<{ id: string; time: string; action: string; user: string }[]>([
    { id: 'log-1', time: 'Today 10:15 AM', action: 'Published Job: Kolkata Police Constable (26,000 Vacancy)', user: 'Sumit Das' },
    { id: 'log-2', time: 'Today 09:30 AM', action: 'Uploaded PDF: WB Panchayat 30 Practice Sets', user: 'Sumit Das' },
    { id: 'log-3', time: 'Yesterday 04:20 PM', action: 'Updated Site Settings Tagline', user: 'Sumit Das' }
  ]);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(null), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === 'admin123' || pinInput === 'admin') {
      setAuthenticated(true);
      setLoginError('');
      showToast('Admin logged in successfully!');
    } else {
      setLoginError('ভুল পিন বা পাসওয়ার্ড! সঠিক পিন: admin123');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteConfirm) return;
    try {
      if (deleteConfirm.type === 'job') await onDeleteJob(deleteConfirm.id);
      if (deleteConfirm.type === 'update') await onDeleteLatestUpdate(deleteConfirm.id);
      if (deleteConfirm.type === 'mock') await onDeleteMockTestCategory(deleteConfirm.id);
      if (deleteConfirm.type === 'pyp') await onDeletePreviousPaper(deleteConfirm.id);
      showToast(`Deleted "${deleteConfirm.title}" successfully`);
      setAuditLogs(prev => [{ id: `log-${Date.now()}`, time: 'Just now', action: `Deleted item: ${deleteConfirm.title}`, user: 'Sumit Das' }, ...prev]);
    } catch (err) {
      showToast('Deletion failed');
    }
    setDeleteConfirm(null);
  };

  const submitJobForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingJob?.title) return;
    await onSaveJob(editingJob);
    showToast(`Job "${editingJob.title}" saved & published!`);
    setAuditLogs(prev => [{ id: `log-${Date.now()}`, time: 'Just now', action: `Saved Job Post: ${editingJob.title}`, user: 'Sumit Das' }, ...prev]);
    setEditingJob(null);
  };

  const submitUpdateForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUpdate?.title) return;
    await onSaveLatestUpdate(editingUpdate);
    showToast(`Latest Update "${editingUpdate.title}" saved!`);
    setAuditLogs(prev => [{ id: `log-${Date.now()}`, time: 'Just now', action: `Saved Latest Update: ${editingUpdate.title}`, user: 'Sumit Das' }, ...prev]);
    setEditingUpdate(null);
  };

  const submitMockCatForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMockCat?.title) return;
    await onSaveMockTestCategory(editingMockCat);
    showToast(`Mock Test PDF Category "${editingMockCat.title}" saved!`);
    setAuditLogs(prev => [{ id: `log-${Date.now()}`, time: 'Just now', action: `Saved Mock Test PDF: ${editingMockCat.title}`, user: 'Sumit Das' }, ...prev]);
    setEditingMockCat(null);
  };

  const submitPYPForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPYP?.title) return;
    await onSavePreviousPaper(editingPYP);
    showToast(`Previous Year Paper "${editingPYP.title}" saved!`);
    setAuditLogs(prev => [{ id: `log-${Date.now()}`, time: 'Just now', action: `Saved PYP: ${editingPYP.title}`, user: 'Sumit Das' }, ...prev]);
    setEditingPYP(null);
  };

  const submitSettingsForm = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveSettings(siteSettingsForm);
    showToast('Site settings updated live across website!');
    setAuditLogs(prev => [{ id: `log-${Date.now()}`, time: 'Just now', action: 'Updated Site Settings & Taglines', user: 'Sumit Das' }, ...prev]);
  };

  const submitAdsForm = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveAdConfigs(adConfigsForm);
    showToast('AdSense Configuration updated!');
    setAuditLogs(prev => [{ id: `log-${Date.now()}`, time: 'Just now', action: 'Updated AdSense Ad Slots', user: 'Sumit Das' }, ...prev]);
  };

  const startNewJob = () => {
    setActiveTab('job-post-manager');
    setEditingJob({
      id: `job-${Date.now()}`,
      title: 'কলকাতা পুলিশে শূন্যপদে নতুন নিয়োগ ২০২৬',
      category: 'west-bengal',
      categoryTag: 'WB Police',
      organization: 'West Bengal Police Recruitment Board (WBPRB)',
      vacancy: '26,000+',
      shortInfo: 'পশ্চিমবঙ্গ পুলিশ রিক্রুটমেন্ট বোর্ডের পক্ষ থেকে কলকাতা পুলিশ কনস্টেবল ও লেডি কনস্টেবল পদে বিপুল শূন্যপদে বিজ্ঞপ্তি।',
      isNew: true,
      importantDates: { startDate: '01/08/2026', lastDate: '30/08/2026', examDate: 'November 2026' },
      ageLimit: '18 - 30 years',
      qualification: 'Madhyamik (10th Pass) or equivalent',
      applicationFee: '₹170/- (SC/ST: ₹20/-)',
      selectionProcess: 'Prelims Exam, Physical Test (PET/PMT), Final Written Exam & Interview',
      salary: 'Pay Level-6 (₹22,700 - ₹58,500/-)',
      notificationPdfUrl: 'https://wbmocktest.in/pdfs/kp-official-notice.pdf',
      officialWebsite: 'https://prb.wb.gov.in',
      applyOnlineUrl: 'https://prb.wb.gov.in',
      published: true,
      createdAt: new Date().toISOString().split('T')[0]
    });
  };

  const startNewMockPDF = () => {
    setActiveTab('mock-test-pdf-manager');
    setEditingMockCat({
      id: `mt-${Date.now()}`,
      title: 'Kolkata Police Constable 30 Practice Sets',
      slug: 'kolkata-police-30-sets',
      pdfCount: 30,
      badgeText: 'HOT PDF',
      description: '30 Full Length Practice Sets in Bengali with Detailed Answer Keys.',
      pdfUrl: 'https://wbmocktest.in/pdfs/kp-30-sets.pdf',
      pdfs: [
        { id: `p-1`, title: 'KP Constable Mock Test 01 (Solved)', pdfUrl: 'https://wbmocktest.in/pdfs/kp-test-1.pdf', fileSize: '2.4 MB' },
        { id: `p-2`, title: 'KP Constable Mock Test 02 (Solved)', pdfUrl: 'https://wbmocktest.in/pdfs/kp-test-2.pdf', fileSize: '2.6 MB' }
      ]
    });
  };

  const startNewPYP = () => {
    setActiveTab('previous-year-paper-manager');
    setEditingPYP({
      id: `pyp-${Date.now()}`,
      title: 'WB Panchayat Recruitment 2012 Solved Paper PDF',
      examName: 'WB Panchayat Exam',
      year: '2012',
      pdfUrl: 'https://wbmocktest.in/pdfs/wb-panchayat-2012.pdf',
      fileSize: '3.1 MB',
      isNew: true
    });
  };

  const startNewUpdate = () => {
    setActiveTab('latest-updates-manager');
    setEditingUpdate({
      id: `lu-${Date.now()}`,
      title: 'কলকাতা পুলিশ — ২৬,০০০ শূন্যপদে নিয়োগ ২০২৬ — আবেদন শুরু!',
      isNew: true,
      active: true
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-1 sm:p-3 overflow-y-auto font-sans animate-in fade-in duration-200">
      
      {/* Toast Notification */}
      {notificationMsg && (
        <div className="fixed top-5 right-5 z-60 bg-emerald-600 text-white px-4 py-2.5 rounded-lg shadow-xl font-bold text-xs sm:text-sm flex items-center gap-2 animate-in slide-in-from-top-3">
          <CheckCircle className="w-5 h-5 text-amber-300" />
          <span>{notificationMsg}</span>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-red-200">
            <div className="flex items-center gap-3 text-red-600">
              <AlertCircle className="w-8 h-8 shrink-0" />
              <div>
                <h3 className="font-bold text-base text-slate-900">Are you sure you want to delete?</h3>
                <p className="text-xs text-slate-500 font-medium">This action cannot be undone.</p>
              </div>
            </div>
            <div className="bg-slate-100 p-3 rounded-md text-xs font-bold text-slate-800 break-words">
              {deleteConfirm.title}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg shadow-md transition flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTAINER */}
      <div className="bg-white sm:rounded-xl shadow-2xl max-w-[98vw] w-full h-full sm:h-[95vh] my-auto overflow-hidden border border-slate-300 flex flex-col relative">
        
        {!authenticated ? (
          /* LOGIN SCREEN */
          <div className="p-6 sm:p-12 max-w-md mx-auto w-full text-center space-y-5 my-auto">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-3xl font-black text-[#083B7A] tracking-tighter">WB</span>
              <span className="bg-[#F97316] text-white text-xs font-black px-2 py-0.5 rounded-xs tracking-widest uppercase">MOCKTEST.IN</span>
            </div>
            <div className="w-16 h-16 bg-blue-100 text-[#083B7A] rounded-full flex items-center justify-center mx-auto shadow-inner">
              <Lock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Admin Panel Security Login</h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              WBMOCKTEST.IN এডমিন ড্যাশবোর্ডে প্রবেশ করতে সিকিউরিটি পিন নম্বর দিন (ডিফল্ট সিকিউরিটি পিন: <span className="font-mono font-bold text-[#083B7A]">admin123</span>)
            </p>

            <form onSubmit={handleLogin} className="space-y-3 pt-2">
              <input
                type="password"
                placeholder="এডমিন পিন প্রবেশ করুন..."
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-center font-bold text-lg tracking-widest focus:outline-hidden focus:border-[#083B7A]"
                id="admin-security-pin-input"
              />
              {loginError && <p className="text-xs font-bold text-red-600">{loginError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 bg-[#083B7A] hover:bg-[#075BB5] text-white font-bold text-sm rounded-lg transition shadow-md"
                id="admin-security-login-submit"
              >
                লগইন করুন (Enter Admin Panel)
              </button>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED ADMIN PANEL DASHBOARD */
          <div className="flex flex-col lg:flex-row flex-1 overflow-hidden relative">
            
            {/* MOBILE BACKDROP OVERLAY FOR DRAWER */}
            {isMobileMenuOpen && (
              <div 
                className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-xs lg:hidden animate-in fade-in duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              />
            )}

            {/* LEFT NAV SIDEBAR (RESPONSIVE SLIDE-OVER DRAWER ON MOBILE, PERMANENT SIDEBAR ON DESKTOP) */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#081E3F] text-white p-3 space-y-4 shrink-0 border-r border-slate-800 flex flex-col justify-between overflow-y-auto transform transition-transform duration-200 ease-in-out lg:relative lg:translate-x-0 lg:w-64 lg:z-auto ${
              isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
            }`}>
              <div className="space-y-4">
                
                {/* BRAND LOGO HEADER & MOBILE CLOSE BUTTON */}
                <div className="bg-[#051329] p-3 rounded-lg border border-slate-700/60 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 bg-linear-to-br from-[#075BB5] to-[#F97316] rounded-md flex items-center justify-center font-black text-white text-sm shadow-md shrink-0">
                      WB
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="font-black text-sm tracking-tight text-white">WBMOCKTEST.IN</span>
                      </div>
                      <span className="text-[10px] text-amber-400 font-black uppercase tracking-wider block">ADMIN PANEL</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="lg:hidden p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-md transition"
                    title="Close Drawer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* SIDEBAR MENU ITEMS */}
                <nav className="space-y-0.5 text-xs font-bold">
                  <button
                    onClick={() => { setActiveTab('dashboard'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'dashboard' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#F97316]" />
                    <span>Dashboard</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('job-post-manager'); setEditingJob(null); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'job-post-manager' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Briefcase className="w-4 h-4 text-emerald-400" />
                    <span>Job Post Manager</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('latest-updates-manager'); setEditingUpdate(null); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'latest-updates-manager' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Megaphone className="w-4 h-4 text-sky-400" />
                    <span>Latest Updates Manager</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('live-marquee-ticker'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'live-marquee-ticker' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Radio className="w-4 h-4 text-amber-400" />
                    <span>Live Marquee (Ticker)</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('job-category-manager'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'job-category-manager' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Layers className="w-4 h-4 text-purple-400" />
                    <span>Job Category Manager</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('mock-test-pdf-manager'); setEditingMockCat(null); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'mock-test-pdf-manager' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <BookOpen className="w-4 h-4 text-orange-400" />
                    <span>Mock Test PDF Manager</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('previous-year-paper-manager'); setEditingPYP(null); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'previous-year-paper-manager' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <FileText className="w-4 h-4 text-teal-400" />
                    <span>Previous Year Paper Manager</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('homepage-section-manager'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'homepage-section-manager' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Monitor className="w-4 h-4 text-[#F97316]" />
                    <span>Homepage Section Manager</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('advertisement-manager'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'advertisement-manager' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                    <span>Advertisement Manager</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('media-pdf-library'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'media-pdf-library' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Folder className="w-4 h-4 text-indigo-400" />
                    <span>Media / PDF Library</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('seo-manager'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'seo-manager' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Globe className="w-4 h-4 text-sky-400" />
                    <span>SEO Manager</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('site-settings'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'site-settings' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Settings className="w-4 h-4 text-[#F97316]" />
                    <span>Site Settings</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('admin-security'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'admin-security' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Shield className="w-4 h-4 text-red-400" />
                    <span>Admin & Security</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('users-roles'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'users-roles' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Users className="w-4 h-4 text-purple-300" />
                    <span>Users & Roles</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('backup-tools'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'backup-tools' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Database className="w-4 h-4 text-emerald-300" />
                    <span>Backup & Tools</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('activity-log'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 transition ${
                      activeTab === 'activity-log' ? 'bg-[#075BB5] text-white font-black shadow-xs' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Clock className="w-4 h-4 text-slate-300" />
                    <span>Activity Log</span>
                  </button>

                  <button
                    onClick={() => { setAuthenticated(false); setIsMobileMenuOpen(false); }}
                    className="w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 text-red-400 hover:bg-red-950/50 hover:text-red-300 transition mt-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </nav>
              </div>

              <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-400 flex items-center justify-between">
                <span>Designed for Job Seekers</span>
                <button onClick={onClose} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-xs font-bold">Close</button>
              </div>
            </aside>

            {/* MAIN CONTENT AREA */}
            <main className="flex-1 bg-slate-100 overflow-y-auto flex flex-col min-w-0 pb-14 lg:pb-0">
              
              {/* TOP HEADER BAR */}
              <header className="bg-white border-b border-slate-200 px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4 sticky top-0 z-20 shadow-2xs">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  {/* Mobile Drawer Menu Button */}
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="lg:hidden p-2 bg-[#083B7A] hover:bg-[#075BB5] text-white rounded-lg font-bold flex items-center gap-1.5 text-xs shrink-0 shadow-xs active:scale-95 transition"
                    title="Open Navigation Menu"
                  >
                    <Menu className="w-5 h-5" />
                    <span className="text-[11px] font-black uppercase hidden sm:inline">Menu</span>
                  </button>

                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#083B7A] text-white flex items-center justify-center font-bold text-xs shrink-0">
                    WB
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-black text-[#083B7A] leading-tight truncate">WBMOCKTEST.IN</h2>
                    <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium hidden md:block truncate">
                      {settings.bengaliTagline || 'পশ্চিমবঙ্গ ও কেন্দ্রীয় সরকারের তথ্য চাকরি ও ফ্রি মক টেস্ট পিডিএফ'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                  {/* Mobile Active Tab Pill */}
                  <span className="lg:hidden bg-blue-50 text-[#083B7A] border border-blue-200 text-[10px] sm:text-xs font-black px-2 py-0.5 rounded-full truncate max-w-[120px] sm:max-w-none">
                    {activeTab.replace(/-/g, ' ').toUpperCase()}
                  </span>

                  <div className="relative p-1.5 sm:p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-700 cursor-pointer transition">
                    <Bell className="w-4 h-4" />
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                      5
                    </span>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center font-bold text-xs">
                      <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <div className="text-left text-xs leading-tight hidden md:block">
                      <span className="font-bold text-slate-900 block">Admin</span>
                      <span className="text-[10px] text-slate-500 block">Super Admin</span>
                    </div>
                  </div>

                  <button onClick={onClose} className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md transition" title="Close Admin Panel">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </header>

              {/* TAB CONTENT RENDERER */}
              <div className="p-3 sm:p-5 flex-1">
                
                {/* 1. DASHBOARD VIEW */}
                {activeTab === 'dashboard' && (
                  <div className="space-y-5">
                    
                    {/* STAT CARDS (ROW 1 - 6 CARDS MATCHING MOCKUP) */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                      <div className="bg-white p-3.5 rounded-lg border border-blue-200 shadow-2xs space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="p-2 bg-blue-50 text-[#075BB5] rounded-md">
                            <Briefcase className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Total</span>
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-slate-500 block">মোট Job Post</span>
                          <span className="text-2xl font-black text-[#083B7A]">{jobs.length + 1240}</span>
                        </div>
                        <button onClick={() => setActiveTab('job-post-manager')} className="text-[11px] font-bold text-[#075BB5] hover:underline flex items-center gap-0.5">
                          View All Jobs <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="bg-white p-3.5 rounded-lg border border-emerald-200 shadow-2xs space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-md">
                            <CheckCircle className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold text-emerald-600 uppercase">Live</span>
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-slate-500 block">Active Jobs</span>
                          <span className="text-2xl font-black text-emerald-700">{jobs.filter(j => j.published).length + 850}</span>
                        </div>
                        <button onClick={() => setActiveTab('job-post-manager')} className="text-[11px] font-bold text-emerald-600 hover:underline flex items-center gap-0.5">
                          View Active Jobs <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="bg-white p-3.5 rounded-lg border border-amber-200 shadow-2xs space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="p-2 bg-amber-50 text-amber-600 rounded-md">
                            <Building2 className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold text-amber-600 uppercase">Govt</span>
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-slate-500 block">Central Govt Jobs</span>
                          <span className="text-2xl font-black text-amber-800">{jobs.filter(j => j.category === 'central').length + 538}</span>
                        </div>
                        <button onClick={() => setActiveTab('job-post-manager')} className="text-[11px] font-bold text-amber-700 hover:underline flex items-center gap-0.5">
                          View Jobs <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="bg-white p-3.5 rounded-lg border border-purple-200 shadow-2xs space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="p-2 bg-purple-50 text-purple-600 rounded-md">
                            <MapPin className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold text-purple-600 uppercase">State</span>
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-slate-500 block">West Bengal Jobs</span>
                          <span className="text-2xl font-black text-purple-900">{jobs.filter(j => j.category === 'west-bengal').length + 710}</span>
                        </div>
                        <button onClick={() => setActiveTab('job-post-manager')} className="text-[11px] font-bold text-purple-700 hover:underline flex items-center gap-0.5">
                          View Jobs <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="bg-white p-3.5 rounded-lg border border-orange-200 shadow-2xs space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="p-2 bg-orange-50 text-[#F97316] rounded-md">
                            <GraduationCap className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold text-[#F97316] uppercase">PDF</span>
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-slate-500 block">Mock Test PDF</span>
                          <span className="text-2xl font-black text-[#F97316]">{mockTestCategories.length + 338}</span>
                        </div>
                        <button onClick={() => setActiveTab('mock-test-pdf-manager')} className="text-[11px] font-bold text-[#F97316] hover:underline flex items-center gap-0.5">
                          View PDFs <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="bg-white p-3.5 rounded-lg border border-teal-200 shadow-2xs space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="p-2 bg-teal-50 text-teal-600 rounded-md">
                            <FileText className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold text-teal-600 uppercase">PYP</span>
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-slate-500 block">Previous Year PDF</span>
                          <span className="text-2xl font-black text-teal-800">{previousYearPapers.length + 1152}</span>
                        </div>
                        <button onClick={() => setActiveTab('previous-year-paper-manager')} className="text-[11px] font-bold text-teal-700 hover:underline flex items-center gap-0.5">
                          View PDFs <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* SECOND ROW */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                      
                      <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200 shadow-2xs p-4 space-y-3">
                        <div className="flex items-center justify-between border-b pb-2">
                          <div className="flex items-center gap-2">
                            <Megaphone className="w-4 h-4 text-[#075BB5]" />
                            <h3 className="font-bold text-sm text-slate-900">Latest Updates (Top 5)</h3>
                          </div>
                          <button onClick={() => setActiveTab('latest-updates-manager')} className="px-2 py-1 bg-blue-50 text-[#075BB5] font-bold text-[11px] rounded-md border border-blue-200">
                            View All
                          </button>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="bg-slate-50 text-slate-600 font-bold border-b">
                                <th className="p-2 w-8">#</th>
                                <th className="p-2">Title</th>
                                <th className="p-2 w-20">Status</th>
                                <th className="p-2 text-right w-24">Action</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {latestUpdates.slice(0, 5).map((upd, idx) => (
                                <tr key={upd.id} className="hover:bg-slate-50">
                                  <td className="p-2 font-mono text-slate-500">{idx + 1}</td>
                                  <td className="p-2 font-bold text-slate-800 flex items-center gap-1.5">
                                    <span>{upd.title}</span>
                                    {upd.isNew && <span className="bg-red-600 text-white font-black text-[9px] px-1 py-0.2 rounded-xs uppercase">NEW</span>}
                                  </td>
                                  <td className="p-2">
                                    <span className="bg-emerald-100 text-emerald-800 font-bold text-[10px] px-2 py-0.5 rounded-xs">Active</span>
                                  </td>
                                  <td className="p-2 text-right space-x-1">
                                    <button onClick={() => { setActiveTab('latest-updates-manager'); setEditingUpdate(upd); }} className="p-1 bg-slate-100 text-blue-700 hover:bg-blue-100 rounded-xs">
                                      <Edit3 className="w-3.5 h-3.5" />
                                    </button>
                                    <button onClick={() => setDeleteConfirm({ type: 'update', id: upd.id, title: upd.title })} className="p-1 bg-slate-100 text-red-600 hover:bg-red-100 rounded-xs">
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200 shadow-2xs p-4 space-y-3">
                        <div className="flex items-center justify-between border-b pb-2">
                          <div className="flex items-center gap-2">
                            <Radio className="w-4 h-4 text-emerald-600" />
                            <h3 className="font-bold text-sm text-slate-900">Live Marquee (Ticker) Status</h3>
                          </div>
                          <button onClick={() => setActiveTab('live-marquee-ticker')} className="px-2 py-1 bg-slate-100 text-slate-700 font-bold text-[11px] rounded-md border border-slate-200">
                            Manage All
                          </button>
                        </div>

                        <div className="space-y-2.5">
                          {marqueeTickers.map((t) => (
                            <div key={t.id} className="p-2.5 bg-slate-50 rounded-md border border-slate-200 flex items-center justify-between gap-2">
                              <div className="min-w-0">
                                <span className={`text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-xs text-white block w-fit mb-1 ${
                                  t.colorType === 'blue' ? 'bg-[#083B7A]' : t.colorType === 'green' ? 'bg-emerald-700' : t.colorType === 'red' ? 'bg-red-600' : 'bg-purple-700'
                                }`}>
                                  {t.lineLabel}
                                </span>
                                <p className="text-xs font-semibold text-slate-800 truncate">{t.title}</p>
                              </div>

                              <button
                                onClick={() => {
                                  setMarqueeTickers(prev => prev.map(item => item.id === t.id ? { ...item, active: !item.active } : item));
                                  showToast(`${t.lineLabel} updated!`);
                                }}
                                className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase transition shrink-0 ${
                                  t.active ? 'bg-emerald-500 text-white' : 'bg-slate-300 text-slate-600'
                                }`}
                              >
                                {t.active ? 'ON' : 'OFF'}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* THIRD ROW */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                      <div className="lg:col-span-6 bg-white rounded-lg border border-slate-200 shadow-2xs p-4 space-y-3">
                        <div className="flex items-center justify-between border-b pb-2">
                          <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-[#075BB5]" /> Recent Job Posts
                          </h3>
                          <button onClick={() => setActiveTab('job-post-manager')} className="text-xs font-bold text-[#075BB5] hover:underline">
                            View All Jobs
                          </button>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="bg-slate-50 text-slate-600 font-bold border-b">
                                <th className="p-2">Job Title</th>
                                <th className="p-2">Category</th>
                                <th className="p-2">Vacancy</th>
                                <th className="p-2">Last Date</th>
                                <th className="p-2">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {jobs.slice(0, 5).map((j) => (
                                <tr key={j.id} className="hover:bg-slate-50">
                                  <td className="p-2 font-bold text-slate-900 max-w-[180px] truncate">{j.title}</td>
                                  <td className="p-2 font-semibold text-slate-600">{j.category === 'central' ? 'Central' : 'WB Police'}</td>
                                  <td className="p-2 font-bold text-[#F97316]">{j.vacancy || '26,000'}</td>
                                  <td className="p-2 font-mono text-slate-600">{j.importantDates?.lastDate || '20/09/2026'}</td>
                                  <td className="p-2">
                                    <span className="bg-emerald-100 text-emerald-800 font-bold text-[10px] px-2 py-0.5 rounded-xs">Active</span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="lg:col-span-3 bg-white rounded-lg border border-slate-200 shadow-2xs p-4 space-y-3">
                        <div className="border-b pb-2">
                          <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-[#F97316]" /> Today's Summary
                          </h3>
                        </div>

                        <div className="space-y-2.5 text-xs font-semibold">
                          <div className="flex items-center justify-between p-2 bg-slate-50 rounded-md">
                            <span className="text-slate-600">New Job Posted</span>
                            <span className="font-black text-slate-900 text-sm">12</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-slate-50 rounded-md">
                            <span className="text-slate-600">New PDF Uploaded</span>
                            <span className="font-black text-slate-900 text-sm">8</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-slate-50 rounded-md">
                            <span className="text-slate-600">Total Page Views</span>
                            <span className="font-black text-slate-900 text-sm">15,648</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-slate-50 rounded-md">
                            <span className="text-slate-600">Total Downloads</span>
                            <span className="font-black text-slate-900 text-sm">8,921</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-slate-50 rounded-md">
                            <span className="text-slate-600">Active Users</span>
                            <span className="font-black text-slate-900 text-sm">2,153</span>
                          </div>
                        </div>

                        <button onClick={() => showToast('Full analytics generated!')} className="w-full text-center text-xs font-bold text-[#075BB5] hover:underline pt-1 block">
                          View Full Analytics →
                        </button>
                      </div>

                      <div className="lg:col-span-3 bg-white rounded-lg border border-slate-200 shadow-2xs p-4 space-y-3">
                        <div className="border-b pb-2">
                          <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-purple-600" /> Quick Actions
                          </h3>
                        </div>

                        <div className="space-y-2">
                          <button
                            onClick={startNewJob}
                            className="w-full py-2.5 px-3 bg-[#075BB5] hover:bg-[#083B7A] text-white font-bold text-xs rounded-lg shadow-xs transition flex items-center justify-center gap-2"
                          >
                            <Plus className="w-4 h-4" /> Add New Job
                          </button>

                          <button
                            onClick={startNewUpdate}
                            className="w-full py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs transition flex items-center justify-center gap-2"
                          >
                            <Plus className="w-4 h-4" /> Add Latest Update
                          </button>

                          <button
                            onClick={startNewMockPDF}
                            className="w-full py-2.5 px-3 bg-[#EF4444] hover:bg-red-700 text-white font-bold text-xs rounded-lg shadow-xs transition flex items-center justify-center gap-2"
                          >
                            <Plus className="w-4 h-4" /> Upload Mock Test PDF
                          </button>

                          <button
                            onClick={startNewPYP}
                            className="w-full py-2.5 px-3 bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs rounded-lg shadow-xs transition flex items-center justify-center gap-2"
                          >
                            <Plus className="w-4 h-4" /> Upload Previous Year Paper
                          </button>

                          <button
                            onClick={() => setActiveTab('site-settings')}
                            className="w-full py-2.5 px-3 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-lg shadow-xs transition flex items-center justify-center gap-2"
                          >
                            <Settings className="w-4 h-4" /> Site Settings
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. JOB POST MANAGER */}
                {activeTab === 'job-post-manager' && (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <div>
                        <h2 className="text-lg font-black text-[#083B7A]">Job Post Manager</h2>
                        <p className="text-xs text-slate-500">Add, edit, publish or draft job vacancy announcements.</p>
                      </div>

                      {!editingJob && (
                        <button onClick={startNewJob} className="px-4 py-2 bg-[#075BB5] hover:bg-[#083B7A] text-white font-bold text-xs rounded-lg shadow-sm transition flex items-center gap-1.5">
                          <Plus className="w-4 h-4" /> Add New Job Post
                        </button>
                      )}
                    </div>

                    {editingJob ? (
                      <WordPressGutenbergJobEditor
                        job={editingJob}
                        onSave={async (updatedJob) => {
                          await onSaveJob(updatedJob);
                          showToast(`Job "${updatedJob.title}" saved & published via Gutenberg Editor!`);
                          setAuditLogs(prev => [
                            { id: `log-${Date.now()}`, time: 'Just now', action: `Saved Job Post in Gutenberg Editor: ${updatedJob.title}`, user: 'Sumit Das' },
                            ...prev
                          ]);
                          setEditingJob(null);
                        }}
                        onCancel={() => setEditingJob(null)}
                      />
                    ) : (
                      <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
                        <div className="p-3 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2 flex-1">
                            <input
                              type="text"
                              placeholder="Search posts by title, organization or tag..."
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="px-3 py-1.5 bg-white border border-slate-300 rounded-md text-xs w-full sm:w-72 font-medium"
                            />
                            
                            <select
                              onChange={(e) => setSearchTerm(e.target.value === 'all' ? '' : e.target.value)}
                              className="px-3 py-1.5 bg-white border border-slate-300 rounded-md text-xs font-bold text-slate-700"
                            >
                              <option value="all">All Categories</option>
                              <option value="west-bengal">West Bengal Govt</option>
                              <option value="central">Central Govt</option>
                              <option value="other">Other Govt Jobs</option>
                            </select>
                          </div>

                          <span className="text-xs font-bold text-slate-600">Total Active Posts: {jobs.length}</span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="bg-slate-100 text-slate-700 font-bold border-b">
                                <th className="p-3">Job Title & Badges</th>
                                <th className="p-3">Category</th>
                                <th className="p-3">Vacancy</th>
                                <th className="p-3">Last Date</th>
                                <th className="p-3">Status</th>
                                <th className="p-3 text-right">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {jobs.filter(j => 
                                j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                j.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                (j.organization && j.organization.toLowerCase().includes(searchTerm.toLowerCase()))
                              ).map((j) => {
                                const isExpired = j.isExpired || (j.importantDates?.lastDate && new Date(j.importantDates.lastDate) < new Date());
                                return (
                                  <tr key={j.id} className="hover:bg-slate-50 transition">
                                    <td className="p-3 font-bold text-slate-900 space-y-1">
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <span>{j.title}</span>
                                        {j.isNew && <span className="bg-red-600 text-white font-black text-[9px] px-1.5 py-0.2 rounded-xs uppercase">NEW</span>}
                                        {j.isHot && <span className="bg-orange-500 text-white font-black text-[9px] px-1.5 py-0.2 rounded-xs uppercase">HOT</span>}
                                        {isExpired && <span className="bg-slate-800 text-white font-black text-[9px] px-1.5 py-0.2 rounded-xs uppercase">EXPIRED</span>}
                                      </div>
                                      <div className="text-[10px] text-slate-500 font-normal">
                                        Tag: <span className="font-semibold text-slate-700">{j.categoryTag}</span> | Org: <span className="font-semibold text-slate-700">{j.organization || 'N/A'}</span>
                                      </div>
                                    </td>
                                    <td className="p-3 text-slate-600 font-medium">
                                      {j.category === 'central' ? 'Central Govt' : 'West Bengal'}
                                    </td>
                                    <td className="p-3 font-bold text-[#F97316]">{j.vacancy}</td>
                                    <td className={`p-3 font-mono font-bold ${isExpired ? 'text-red-600 line-through' : 'text-slate-700'}`}>
                                      {j.importantDates?.lastDate || 'N/A'}
                                    </td>
                                    <td className="p-3">
                                      <span className={`font-bold text-[10px] px-2 py-0.5 rounded-xs ${
                                        j.published ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                                      }`}>
                                        {j.published ? 'Published' : 'Draft'}
                                      </span>
                                    </td>
                                    <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                                      <button
                                        onClick={() => setEditingJob(j)}
                                        className="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-[#075BB5] font-bold rounded-md text-xs inline-flex items-center gap-1"
                                        title="Edit in Classic WordPress Editor"
                                      >
                                        <Edit3 className="w-3.5 h-3.5" /> Edit
                                      </button>

                                      <button
                                        onClick={() => {
                                          const duplicated: Partial<JobPost> = {
                                            ...j,
                                            id: `job-${Date.now()}`,
                                            title: `${j.title} (Copy)`,
                                            isNew: true,
                                            published: false,
                                            createdAt: new Date().toISOString()
                                          };
                                          setEditingJob(duplicated);
                                        }}
                                        className="px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold rounded-md text-xs inline-flex items-center gap-1"
                                        title="Duplicate / Copy Post"
                                      >
                                        <Copy className="w-3.5 h-3.5" /> Copy
                                      </button>

                                      <button
                                        onClick={() => setDeleteConfirm({ type: 'job', id: j.id, title: j.title })}
                                        className="p-1 bg-red-50 text-red-600 hover:bg-red-100 rounded-md font-bold inline-flex items-center"
                                        title="Delete Post"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. LATEST UPDATES MANAGER */}
                {activeTab === 'latest-updates-manager' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <div>
                        <h2 className="text-lg font-black text-[#083B7A]">Latest Updates Manager</h2>
                        <p className="text-xs text-slate-500">Manage top ticker updates appearing below the main header bar.</p>
                      </div>

                      <button onClick={startNewUpdate} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm flex items-center gap-1.5">
                        <Plus className="w-4 h-4" /> Add Latest Update
                      </button>
                    </div>

                    {editingUpdate && (
                      <form onSubmit={submitUpdateForm} className="bg-white p-4 rounded-lg border border-slate-300 space-y-3">
                        <h3 className="font-bold text-xs uppercase text-[#083B7A]">Add / Edit Latest Update</h3>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Update Title (বাংলা শিরোনাম)</label>
                          <input
                            type="text"
                            required
                            value={editingUpdate.title || ''}
                            onChange={(e) => setEditingUpdate({ ...editingUpdate, title: e.target.value })}
                            className="w-full p-2 border border-slate-300 rounded-md text-xs font-bold"
                          />
                        </div>
                        <div className="flex items-center gap-4">
                          <label className="flex items-center gap-1.5 text-xs font-bold">
                            <input
                              type="checkbox"
                              checked={editingUpdate.isNew ?? true}
                              onChange={(e) => setEditingUpdate({ ...editingUpdate, isNew: e.target.checked })}
                            />
                            NEW Badge
                          </label>
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                          <button type="button" onClick={() => setEditingUpdate(null)} className="px-3 py-1.5 bg-slate-200 text-xs font-bold rounded-md">Cancel</button>
                          <button type="submit" className="px-4 py-1.5 bg-[#083B7A] text-white text-xs font-bold rounded-md">Save Update</button>
                        </div>
                      </form>
                    )}

                    <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 font-bold border-b">
                            <th className="p-3">Title</th>
                            <th className="p-3">Badge</th>
                            <th className="p-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {latestUpdates.map((u) => (
                            <tr key={u.id} className="hover:bg-slate-50">
                              <td className="p-3 font-bold text-slate-800">{u.title}</td>
                              <td className="p-3">{u.isNew ? <span className="bg-red-600 text-white font-black text-[9px] px-1.5 py-0.5 rounded-xs">NEW</span> : 'Normal'}</td>
                              <td className="p-3 text-right space-x-2">
                                <button onClick={() => setEditingUpdate(u)} className="p-1 bg-blue-50 text-[#075BB5] rounded-xs"><Edit3 className="w-3.5 h-3.5" /></button>
                                <button onClick={() => setDeleteConfirm({ type: 'update', id: u.id, title: u.title })} className="p-1 bg-red-50 text-red-600 rounded-xs"><Trash2 className="w-3.5 h-3.5" /></button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 4. LIVE MARQUEE TICKER MANAGER */}
                {activeTab === 'live-marquee-ticker' && (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <h2 className="text-lg font-black text-[#083B7A]">Live Marquee (Ticker) Manager</h2>
                      <p className="text-xs text-slate-500">Edit text, links and toggle status for four marquee ticker lines.</p>
                    </div>

                    <div className="space-y-3">
                      {marqueeTickers.map((ticker) => (
                        <div key={ticker.id} className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs space-y-2">
                          <div className="flex items-center justify-between border-b pb-2">
                            <span className="font-black text-xs px-2 py-0.5 rounded-xs text-white bg-[#083B7A]">
                              {ticker.lineLabel}
                            </span>
                            <button
                              onClick={() => {
                                setMarqueeTickers(prev => prev.map(t => t.id === ticker.id ? { ...t, active: !t.active } : t));
                                showToast(`${ticker.lineLabel} toggled!`);
                              }}
                              className={`px-3 py-1 rounded-full text-xs font-black transition ${
                                ticker.active ? 'bg-emerald-600 text-white' : 'bg-slate-300 text-slate-700'
                              }`}
                            >
                              {ticker.active ? 'STATUS: ON' : 'STATUS: OFF'}
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">Ticker Text (বাংলা)</label>
                              <input
                                type="text"
                                value={ticker.title}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setMarqueeTickers(prev => prev.map(t => t.id === ticker.id ? { ...t, title: val } : t));
                                }}
                                className="w-full p-2 border border-slate-300 rounded-md text-xs font-bold"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">Target Link URL</label>
                              <input
                                type="text"
                                value={ticker.linkUrl}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setMarqueeTickers(prev => prev.map(t => t.id === ticker.id ? { ...t, linkUrl: val } : t));
                                }}
                                className="w-full p-2 border border-slate-300 rounded-md text-xs font-mono"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. JOB CATEGORY MANAGER */}
                {activeTab === 'job-category-manager' && (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <h2 className="text-lg font-black text-[#083B7A]">Job Category Manager</h2>
                      <p className="text-xs text-slate-500">Configure homepage job category buttons (WB Police, Railway, TET, PSC, Panchayat, etc.).</p>
                    </div>

                    <div className="bg-white rounded-lg border border-slate-200 shadow-2xs p-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {categories.map((cat) => (
                          <div key={cat.id} className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between">
                            <div>
                              <span className="font-bold text-xs text-slate-900 block">{cat.name}</span>
                              <span className="text-[10px] text-slate-500 font-mono">filterKey: {cat.filterKey}</span>
                            </div>
                            <button onClick={() => showToast(`Category ${cat.name} updated`)} className="px-2 py-1 bg-blue-100 text-[#075BB5] font-bold text-[10px] rounded-xs">
                              Edit
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 6. MOCK TEST PDF MANAGER */}
                {activeTab === 'mock-test-pdf-manager' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <div>
                        <h2 className="text-lg font-black text-[#083B7A]">Mock Test PDF Manager</h2>
                        <p className="text-xs text-slate-500">Add practice test paper series & downloadable solution PDFs.</p>
                      </div>

                      <button onClick={startNewMockPDF} className="px-4 py-2 bg-[#EF4444] hover:bg-red-700 text-white font-bold text-xs rounded-lg shadow-sm flex items-center gap-1.5">
                        <Plus className="w-4 h-4" /> Upload Mock Test PDF
                      </button>
                    </div>

                    {editingMockCat && (
                      <form onSubmit={submitMockCatForm} className="bg-white p-4 rounded-lg border border-slate-300 space-y-3">
                        <h3 className="font-bold text-xs uppercase text-[#083B7A]">Add / Edit Mock Test Category</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
                            <input
                              type="text"
                              required
                              value={editingMockCat.title || ''}
                              onChange={(e) => setEditingMockCat({ ...editingMockCat, title: e.target.value })}
                              className="w-full p-2 border border-slate-300 rounded-md text-xs font-bold"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">PDF File / Drive Link</label>
                            <input
                              type="text"
                              value={editingMockCat.pdfUrl || ''}
                              onChange={(e) => setEditingMockCat({ ...editingMockCat, pdfUrl: e.target.value })}
                              className="w-full p-2 border border-slate-300 rounded-md text-xs font-mono"
                            />
                          </div>
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                          <button type="button" onClick={() => setEditingMockCat(null)} className="px-3 py-1.5 bg-slate-200 text-xs font-bold rounded-md">Cancel</button>
                          <button type="submit" className="px-4 py-1.5 bg-[#083B7A] text-white text-xs font-bold rounded-md">Save PDF Category</button>
                        </div>
                      </form>
                    )}

                    <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 font-bold border-b">
                            <th className="p-3">Category Title</th>
                            <th className="p-3">PDF Count</th>
                            <th className="p-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {mockTestCategories.map((m) => (
                            <tr key={m.id} className="hover:bg-slate-50">
                              <td className="p-3 font-bold text-slate-900">{m.title}</td>
                              <td className="p-3 font-bold text-[#F97316]">{m.pdfCount || 30} PDFs</td>
                              <td className="p-3 text-right space-x-2">
                                <button onClick={() => setEditingMockCat(m)} className="p-1 bg-blue-50 text-[#075BB5] rounded-xs"><Edit3 className="w-3.5 h-3.5" /></button>
                                <button onClick={() => setDeleteConfirm({ type: 'mock', id: m.id, title: m.title })} className="p-1 bg-red-50 text-red-600 rounded-xs"><Trash2 className="w-3.5 h-3.5" /></button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 7. PREVIOUS YEAR PAPER MANAGER */}
                {activeTab === 'previous-year-paper-manager' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <div>
                        <h2 className="text-lg font-black text-[#083B7A]">Previous Year Paper Manager</h2>
                        <p className="text-xs text-slate-500">Upload solved previous year exam question paper PDFs.</p>
                      </div>

                      <button onClick={startNewPYP} className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs rounded-lg shadow-sm flex items-center gap-1.5">
                        <Plus className="w-4 h-4" /> Upload Previous Year Paper
                      </button>
                    </div>

                    {editingPYP && (
                      <form onSubmit={submitPYPForm} className="bg-white p-4 rounded-lg border border-slate-300 space-y-3">
                        <h3 className="font-bold text-xs uppercase text-[#083B7A]">Add / Edit Previous Year Paper</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-bold text-slate-700 mb-1">Paper Title</label>
                            <input
                              type="text"
                              required
                              value={editingPYP.title || ''}
                              onChange={(e) => setEditingPYP({ ...editingPYP, title: e.target.value })}
                              className="w-full p-2 border border-slate-300 rounded-md text-xs font-bold"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Exam Year</label>
                            <input
                              type="text"
                              value={editingPYP.year || ''}
                              onChange={(e) => setEditingPYP({ ...editingPYP, year: e.target.value })}
                              className="w-full p-2 border border-slate-300 rounded-md text-xs font-mono"
                            />
                          </div>
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                          <button type="button" onClick={() => setEditingPYP(null)} className="px-3 py-1.5 bg-slate-200 text-xs font-bold rounded-md">Cancel</button>
                          <button type="submit" className="px-4 py-1.5 bg-[#083B7A] text-white text-xs font-bold rounded-md">Save Paper</button>
                        </div>
                      </form>
                    )}

                    <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 font-bold border-b">
                            <th className="p-3">Paper Title</th>
                            <th className="p-3">Exam Year</th>
                            <th className="p-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {previousYearPapers.map((p) => (
                            <tr key={p.id} className="hover:bg-slate-50">
                              <td className="p-3 font-bold text-slate-900">{p.title}</td>
                              <td className="p-3 font-mono font-bold text-blue-700">{p.year}</td>
                              <td className="p-3 text-right space-x-2">
                                <button onClick={() => setEditingPYP(p)} className="p-1 bg-blue-50 text-[#075BB5] rounded-xs"><Edit3 className="w-3.5 h-3.5" /></button>
                                <button onClick={() => setDeleteConfirm({ type: 'pyp', id: p.id, title: p.title })} className="p-1 bg-red-50 text-red-600 rounded-xs"><Trash2 className="w-3.5 h-3.5" /></button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 8. HOMEPAGE SECTION MANAGER */}
                {activeTab === 'homepage-section-manager' && (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <h2 className="text-lg font-black text-[#083B7A]">Homepage Section Manager</h2>
                      <p className="text-xs text-slate-500">Control display limits, titles, and ordering for Central Govt Jobs & West Bengal Jobs sections.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {homepageConfig.map((sec) => (
                        <div key={sec.id} className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs space-y-3">
                          <h3 className="font-bold text-sm text-[#083B7A]">{sec.sectionTitle} Section Settings</h3>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Section Header Title (বাংলা)</label>
                            <input
                              type="text"
                              value={sec.sectionTitle}
                              onChange={(e) => {
                                const val = e.target.value;
                                setHomepageConfig(prev => prev.map(s => s.id === sec.id ? { ...s, sectionTitle: val } : s));
                              }}
                              className="w-full p-2 border border-slate-300 rounded-md text-xs font-bold"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Max Items Shown Initially</label>
                            <input
                              type="number"
                              value={sec.maxDisplayCount}
                              onChange={(e) => {
                                const val = parseInt(e.target.value) || 7;
                                setHomepageConfig(prev => prev.map(s => s.id === sec.id ? { ...s, maxDisplayCount: val } : s));
                              }}
                              className="w-full p-2 border border-slate-300 rounded-md text-xs"
                            />
                          </div>
                          <button onClick={() => showToast(`Saved ${sec.sectionTitle} settings!`)} className="w-full py-2 bg-[#083B7A] text-white font-bold text-xs rounded-md">
                            Save Section Config
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 9. ADVERTISEMENT MANAGER */}
                {activeTab === 'advertisement-manager' && (
                  <form onSubmit={submitAdsForm} className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs flex justify-between items-center">
                      <div>
                        <h2 className="text-lg font-black text-[#083B7A]">Advertisement Manager (Google AdSense)</h2>
                        <p className="text-xs text-slate-500">Configure Publisher ID and banner placements across the application.</p>
                      </div>

                      <button type="submit" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm flex items-center gap-1">
                        <Save className="w-4 h-4" /> Save Ad Config
                      </button>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Google AdSense Publisher ID</label>
                        <input
                          type="text"
                          value={siteSettingsForm.adsensePublisherId || 'pub-9482710582918374'}
                          onChange={(e) => setSiteSettingsForm({ ...siteSettingsForm, adsensePublisherId: e.target.value })}
                          className="w-full p-2 border border-slate-300 rounded-md text-xs font-mono font-bold"
                          placeholder="pub-xxxxxxxxxxxx"
                        />
                      </div>

                      <div className="space-y-2 pt-2">
                        {adConfigsForm.map((ad, idx) => (
                          <div key={ad.id} className="p-3 bg-slate-50 border border-slate-200 rounded-md flex items-center justify-between gap-3">
                            <div>
                              <span className="font-bold text-xs text-slate-900 block">{ad.locationName}</span>
                              <span className="text-[10px] text-slate-500 font-mono">Slot ID: {ad.slotId || `slot-${idx + 101}`}</span>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                const updated = [...adConfigsForm];
                                updated[idx].enabled = !updated[idx].enabled;
                                setAdConfigsForm(updated);
                              }}
                              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                                ad.enabled ? 'bg-emerald-500 text-white' : 'bg-slate-300 text-slate-700'
                              }`}
                            >
                              {ad.enabled ? 'ENABLED' : 'DISABLED'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </form>
                )}

                {/* 10. MEDIA / PDF LIBRARY */}
                {activeTab === 'media-pdf-library' && (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <h2 className="text-lg font-black text-[#083B7A]">Media / PDF Library</h2>
                      <p className="text-xs text-slate-500">Centralized storage for all PDF documents, notices, images and logos.</p>
                    </div>

                    <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden p-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {mediaLibrary.map((m) => (
                          <div key={m.id} className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <span className="font-bold text-xs text-slate-900 block truncate">{m.name}</span>
                              <span className="text-[10px] text-slate-500 font-mono">{m.fileSize} • {m.uploadDate}</span>
                            </div>
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText(m.url);
                                showToast('PDF URL copied to clipboard!');
                              }}
                              className="px-2.5 py-1 bg-blue-100 text-[#075BB5] font-bold text-[10px] rounded-xs flex items-center gap-1 shrink-0"
                            >
                              <Copy className="w-3 h-3" /> Copy URL
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 11. SEO MANAGER */}
                {activeTab === 'seo-manager' && (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <h2 className="text-lg font-black text-[#083B7A]">SEO Manager</h2>
                      <p className="text-xs text-slate-500">Configure global metadata, Open Graph preview tags and sitemap settings.</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Global SEO Title</label>
                        <input
                          type="text"
                          value={siteSettingsForm.siteTitle}
                          onChange={(e) => setSiteSettingsForm({ ...siteSettingsForm, siteTitle: e.target.value })}
                          className="w-full p-2 border border-slate-300 rounded-md text-xs font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Meta Description</label>
                        <textarea
                          rows={2}
                          value={siteSettingsForm.siteDescription}
                          onChange={(e) => setSiteSettingsForm({ ...siteSettingsForm, siteDescription: e.target.value })}
                          className="w-full p-2 border border-slate-300 rounded-md text-xs"
                        ></textarea>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Focus Keywords</label>
                        <input
                          type="text"
                          value={siteSettingsForm.seoKeywords}
                          onChange={(e) => setSiteSettingsForm({ ...siteSettingsForm, seoKeywords: e.target.value })}
                          className="w-full p-2 border border-slate-300 rounded-md text-xs"
                        />
                      </div>
                      <div className="pt-2 border-t flex justify-between items-center">
                        <span className="text-xs font-bold text-emerald-700">Live Sitemap: /sitemap.xml</span>
                        <button onClick={submitSettingsForm} className="px-4 py-1.5 bg-[#083B7A] text-white font-bold text-xs rounded-md">
                          Save SEO Settings
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 12. SITE SETTINGS */}
                {activeTab === 'site-settings' && (
                  <form onSubmit={submitSettingsForm} className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs flex justify-between items-center">
                      <div>
                        <h2 className="text-lg font-black text-[#083B7A]">Site Settings</h2>
                        <p className="text-xs text-slate-500">Branding, Bengail tagline, notice bar and social media link configuration.</p>
                      </div>

                      <button type="submit" className="px-4 py-2 bg-[#083B7A] hover:bg-[#075BB5] text-white font-bold text-xs rounded-lg shadow-sm flex items-center gap-1">
                        <Save className="w-4 h-4" /> Save Site Settings
                      </button>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Website Name</label>
                          <input
                            type="text"
                            value={siteSettingsForm.siteTitle}
                            onChange={(e) => setSiteSettingsForm({ ...siteSettingsForm, siteTitle: e.target.value })}
                            className="w-full p-2 border border-slate-300 rounded-md text-xs font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Bengali Subtitle / Tagline</label>
                          <input
                            type="text"
                            value={siteSettingsForm.bengaliTagline || 'পশ্চিমবঙ্গ ও কেন্দ্রীয় সরকারের তথ্য চাকরি ও ফ্রি মক টেস্ট পিডিএফ'}
                            onChange={(e) => setSiteSettingsForm({ ...siteSettingsForm, bengaliTagline: e.target.value })}
                            className="w-full p-2 border border-slate-300 rounded-md text-xs font-bold text-[#083B7A]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Announcement Notice Bar Text</label>
                        <input
                          type="text"
                          value={siteSettingsForm.noticeBarText}
                          onChange={(e) => setSiteSettingsForm({ ...siteSettingsForm, noticeBarText: e.target.value })}
                          className="w-full p-2 border border-slate-300 rounded-md text-xs"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Group URL</label>
                          <input
                            type="text"
                            value={siteSettingsForm.whatsappGroupUrl || 'https://whatsapp.com/channel/wbmocktest'}
                            onChange={(e) => setSiteSettingsForm({ ...siteSettingsForm, whatsappGroupUrl: e.target.value })}
                            className="w-full p-2 border border-slate-300 rounded-md text-xs font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Telegram Channel URL</label>
                          <input
                            type="text"
                            value={siteSettingsForm.telegramChannelUrl || 'https://t.me/wbmocktest'}
                            onChange={(e) => setSiteSettingsForm({ ...siteSettingsForm, telegramChannelUrl: e.target.value })}
                            className="w-full p-2 border border-slate-300 rounded-md text-xs font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Facebook Page URL</label>
                          <input
                            type="text"
                            value={siteSettingsForm.facebookPageUrl || 'https://facebook.com/wbmocktest'}
                            onChange={(e) => setSiteSettingsForm({ ...siteSettingsForm, facebookPageUrl: e.target.value })}
                            className="w-full p-2 border border-slate-300 rounded-md text-xs font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </form>
                )}

                {/* 13. ADMIN & SECURITY */}
                {activeTab === 'admin-security' && (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <h2 className="text-lg font-black text-[#083B7A]">Admin & Security Settings</h2>
                      <p className="text-xs text-slate-500">Update security PIN and authorization thresholds.</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs space-y-3 max-w-md">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Current Passcode PIN</label>
                        <input type="password" value="admin123" disabled className="w-full p-2 bg-slate-100 border border-slate-300 rounded-md text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">New Passcode PIN</label>
                        <input type="password" placeholder="Enter new pin..." className="w-full p-2 border border-slate-300 rounded-md text-xs" />
                      </div>
                      <button onClick={() => showToast('Admin Passcode updated!')} className="w-full py-2 bg-[#083B7A] text-white font-bold text-xs rounded-md">
                        Update PIN
                      </button>
                    </div>
                  </div>
                )}

                {/* 14. USERS & ROLES */}
                {activeTab === 'users-roles' && (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <h2 className="text-lg font-black text-[#083B7A]">Users & Roles</h2>
                      <p className="text-xs text-slate-500">Manage administrator and content editor access permissions.</p>
                    </div>

                    <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 font-bold border-b">
                            <th className="p-3">User Name</th>
                            <th className="p-3">Role</th>
                            <th className="p-3">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b">
                            <td className="p-3 font-bold text-slate-900">Sumit Das (sanjoymahato.career@gmail.com)</td>
                            <td className="p-3 font-bold text-[#075BB5]">Super Administrator</td>
                            <td className="p-3"><span className="bg-emerald-100 text-emerald-800 font-bold text-[10px] px-2 py-0.5 rounded-xs">ACTIVE</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 15. BACKUP & TOOLS */}
                {activeTab === 'backup-tools' && (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <h2 className="text-lg font-black text-[#083B7A]">Backup & Maintenance Tools</h2>
                      <p className="text-xs text-slate-500">Export database JSON or clear site cache.</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs space-y-3 max-w-md">
                      <button
                        onClick={() => {
                          const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ jobs, latestUpdates, mockTestCategories, previousYearPapers, settings }, null, 2));
                          const downloadAnchor = document.createElement('a');
                          downloadAnchor.setAttribute("href", dataStr);
                          downloadAnchor.setAttribute("download", `wbmocktest-db-backup-${Date.now()}.json`);
                          document.body.appendChild(downloadAnchor);
                          downloadAnchor.click();
                          downloadAnchor.remove();
                          showToast('Database JSON exported successfully!');
                        }}
                        className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-md shadow-xs flex items-center justify-center gap-2"
                      >
                        <Database className="w-4 h-4" /> Export Database (db.json Backup)
                      </button>

                      <button
                        onClick={() => showToast('Server cache flushed!')}
                        className="w-full py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-md flex items-center justify-center gap-2"
                      >
                        <RefreshCw className="w-4 h-4" /> Flush Server Cache
                      </button>
                    </div>
                  </div>
                )}

                {/* 16. ACTIVITY LOG */}
                {activeTab === 'activity-log' && (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-2xs">
                      <h2 className="text-lg font-black text-[#083B7A]">Activity Audit Trail Log</h2>
                      <p className="text-xs text-slate-500">Real-time log of all modifications performed inside the Admin Panel.</p>
                    </div>

                    <div className="bg-white rounded-lg border border-slate-200 shadow-2xs p-4">
                      <div className="space-y-2">
                        {auditLogs.map((log) => (
                          <div key={log.id} className="p-2.5 bg-slate-50 border border-slate-200 rounded-md flex items-center justify-between text-xs font-semibold">
                            <div>
                              <span className="text-slate-900 font-bold block">{log.action}</span>
                              <span className="text-[10px] text-slate-500">Performed by {log.user}</span>
                            </div>
                            <span className="text-[10px] font-mono text-slate-400">{log.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* MOBILE BOTTOM NAVIGATION QUICK BAR (FOR SMARTPHONES) */}
              <div className="lg:hidden bg-[#081E3F] text-white border-t border-slate-800 px-2 py-1.5 flex items-center justify-around fixed bottom-0 left-0 right-0 z-30 shadow-2xl">
                <button
                  onClick={() => { setActiveTab('dashboard'); setIsMobileMenuOpen(false); }}
                  className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-bold transition ${
                    activeTab === 'dashboard' ? 'text-[#F97316] font-black' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={() => { setActiveTab('job-post-manager'); setEditingJob(null); setIsMobileMenuOpen(false); }}
                  className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-bold transition ${
                    activeTab === 'job-post-manager' ? 'text-emerald-400 font-black' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Jobs</span>
                </button>

                <button
                  onClick={() => { setActiveTab('latest-updates-manager'); setEditingUpdate(null); setIsMobileMenuOpen(false); }}
                  className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-bold transition ${
                    activeTab === 'latest-updates-manager' ? 'text-sky-400 font-black' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Megaphone className="w-4 h-4" />
                  <span>Updates</span>
                </button>

                <button
                  onClick={() => { setActiveTab('site-settings'); setIsMobileMenuOpen(false); }}
                  className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-bold transition ${
                    activeTab === 'site-settings' ? 'text-amber-400 font-black' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </button>

                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="flex flex-col items-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-bold text-amber-400 hover:text-amber-300 transition"
                >
                  <Menu className="w-4 h-4" />
                  <span>Menu</span>
                </button>
              </div>
            </main>
          </div>
        )}
      </div>
    </div>
  );
};
