import React, { useState } from 'react';
import { JobPost } from '../types';
import {
  Plus,
  Undo,
  Redo,
  Settings,
  Eye,
  Globe,
  Save,
  X,
  Type,
  Heading,
  List,
  Quote,
  Table,
  Image as ImageIcon,
  AlertTriangle,
  ExternalLink,
  Calendar,
  FileText,
  Link2,
  Tag,
  Clock,
  Sparkles,
  Smartphone,
  Tablet,
  Monitor,
  ChevronRight,
  ChevronDown,
  Bold,
  Italic,
  Underline,
  FileDown,
  Info,
  Award,
  DollarSign,
  Briefcase,
  Search,
  CheckCircle2,
  ListOrdered,
  Code,
  Check
} from 'lucide-react';

interface WordPressGutenbergJobEditorProps {
  job: Partial<JobPost>;
  onSave: (updatedJob: Partial<JobPost>) => void;
  onCancel: () => void;
  onPreview?: (job: Partial<JobPost>) => void;
}

export const WordPressGutenbergJobEditor: React.FC<WordPressGutenbergJobEditorProps> = ({
  job,
  onSave,
  onCancel
}) => {
  const [formData, setFormData] = useState<Partial<JobPost>>({
    title: job.title || '',
    slug: job.slug || (job.title ? job.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') : ''),
    category: job.category || 'west-bengal',
    categoryTag: job.categoryTag || 'WB Police, Govt Jobs',
    organization: job.organization || '',
    vacancy: job.vacancy || '',
    shortInfo: job.shortInfo || '',
    isNew: job.isNew ?? true,
    isHot: job.isHot ?? false,
    isUrgent: job.isUrgent ?? false,
    isExpired: job.isExpired ?? false,
    displayOrder: job.displayOrder ?? 1,
    isFeatured: job.isFeatured ?? false,
    importantDates: job.importantDates || {
      startDate: new Date().toISOString().split('T')[0],
      lastDate: '',
      examDate: 'Notified Soon',
      notificationDate: new Date().toISOString().split('T')[0]
    },
    ageLimit: job.ageLimit || '',
    qualification: job.qualification || '',
    applicationFee: job.applicationFee || '',
    scStFee: (job as any).scStFee || '',
    femaleFee: (job as any).femaleFee || '',
    selectionProcess: job.selectionProcess || '',
    salary: job.salary || '',
    notificationPdfUrl: job.notificationPdfUrl || '',
    officialWebsite: job.officialWebsite || '',
    applyOnlineUrl: job.applyOnlineUrl || '',
    admitCardUrl: job.admitCardUrl || '',
    resultUrl: job.resultUrl || '',
    customLinks: job.customLinks || [],
    published: job.published ?? true,
    schedulePublishDate: job.schedulePublishDate || '',
    jobLocation: job.jobLocation || 'West Bengal, India',
    seoTitle: job.seoTitle || (job.title ? `${job.title} - Official Notice & Apply Online` : ''),
    seoDescription: job.seoDescription || (job.shortInfo ? job.shortInfo.replace(/<[^>]*>?/gm, '').substring(0, 150) : ''),
    focusKeyword: job.focusKeyword || 'WB Jobs 2026',
    socialImageUrl: job.socialImageUrl || ''
  });

  const [editorMode, setEditorMode] = useState<'gutenberg' | 'classic' | 'code'>('gutenberg');
  const [mobileActiveTab, setMobileActiveTab] = useState<'editor' | 'fields' | 'dates' | 'seo' | 'settings'>('editor');
  
  const [showBlockInserter, setShowBlockInserter] = useState(false);
  const [showRightSidebar, setShowRightSidebar] = useState(true);
  const [sidebarTab, setSidebarTab] = useState<'post' | 'block'>('post');
  
  const [showLivePreviewModal, setShowLivePreviewModal] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('mobile');
  const [showPresetsMenu, setShowPresetsMenu] = useState(false);

  // Accordion States for Mobile / Sidebar Post Settings
  const [statusOpen, setStatusOpen] = useState(true);
  const [categoriesOpen, setCategoriesOpen] = useState(true);
  const [jobSpecsOpen, setJobSpecsOpen] = useState(true);
  const [importantDatesOpen, setImportantDatesOpen] = useState(true);
  const [seoOpen, setSeoOpen] = useState(true);
  const [featuredOpen, setFeaturedOpen] = useState(true);

  const handleTitleChange = (val: string) => {
    const autoSlug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    setFormData(prev => ({
      ...prev,
      title: val,
      slug: prev.slug || autoSlug,
      seoTitle: prev.seoTitle || `${val} | WBMockTest.in`
    }));
  };

  const insertBlockSnippet = (snippetHtml: string) => {
    setFormData(prev => ({
      ...prev,
      shortInfo: (prev.shortInfo ? prev.shortInfo + '\n\n' : '') + snippetHtml
    }));
    setShowBlockInserter(false);
  };

  // Quick preset templates for WB / Govt Jobs (Mobile 1-Tap fill)
  const applyPresetTemplate = (presetType: 'wb-police' | 'railway' | 'wb-tet' | 'wbpsc') => {
    if (presetType === 'wb-police') {
      setFormData(prev => ({
        ...prev,
        title: prev.title || 'WB Police Constable Recruitment 2026 – Apply Online for Vacancies',
        organization: 'West Bengal Police Recruitment Board (WBPRB)',
        vacancy: '10,250+ Posts',
        qualification: 'Madhyamik (10th) Passed from WBBSE',
        ageLimit: '18 to 30 Years (Relaxation for SC/ST/OBC)',
        salary: 'Pay Level-6 (₹22,700 - ₹58,500/-)',
        applicationFee: '₹170/- (General/OBC)',
        scStFee: '₹20/- (Processing Fee Only)',
        femaleFee: '₹170/-',
        category: 'west-bengal',
        categoryTag: 'WB Police, Madhyamik Pass, Govt Job',
        importantDates: {
          startDate: new Date().toISOString().split('T')[0],
          lastDate: '30/08/2026',
          examDate: 'Notified Soon',
          notificationDate: new Date().toISOString().split('T')[0]
        },
        shortInfo: prev.shortInfo || `<div style="background-color:#eff6ff; border-left:4px solid #075bb5; padding:12px; margin-bottom:12px; border-radius:6px;"><p style="margin:0; font-weight:bold; color:#1e3a8a;">📢 পশ্চিমবঙ্গ পুলিশ কনস্টেবল নিয়োগ ২০২৬</p><p style="margin:4px 0 0 0; color:#1e40af;">পশ্চিমবঙ্গ পুলিশ রিক্রুটমেন্ট বোর্ড (WBPRB)-এর মাধ্যমে মাধ্যমিক পাশে বিরাট নিয়োগের অফিসিয়াল বিজ্ঞপ্তি প্রকাশিত হয়েছে। নিচে আবেদনের সম্পূর্ণ বিবরণ ও লিঙ্ক দেওয়া হলো।</p></div>`
      }));
    } else if (presetType === 'railway') {
      setFormData(prev => ({
        ...prev,
        title: prev.title || 'Railway Group D & NTPC Recruitment 2026 – Huge Vacancies Apply Online',
        organization: 'Railway Recruitment Board (RRB)',
        vacancy: '32,000+ Posts',
        qualification: '10th Pass / ITI from recognized board',
        ageLimit: '18 to 33 Years',
        salary: 'Level 1 (₹18,000 - ₹56,900/-)',
        applicationFee: '₹500/- (General/OBC)',
        scStFee: '₹250/- (Refundable)',
        femaleFee: '₹250/- (Refundable)',
        category: 'central',
        categoryTag: 'Railway Jobs, RRB, 10th Pass',
        importantDates: {
          startDate: new Date().toISOString().split('T')[0],
          lastDate: '15/09/2026',
          examDate: 'CBT Exam Soon',
          notificationDate: new Date().toISOString().split('T')[0]
        }
      }));
    } else if (presetType === 'wb-tet') {
      setFormData(prev => ({
        ...prev,
        title: prev.title || 'West Bengal Primary TET Notification 2026 – Online Application Form',
        organization: 'West Bengal Board of Primary Education (WBBPE)',
        vacancy: 'Check Official Notice',
        qualification: 'Higher Secondary (50%) + D.El.Ed / B.Ed Passed',
        ageLimit: '18 to 40 Years',
        salary: 'As per WBBPE Pay Rules',
        applicationFee: '₹500/- (General)',
        scStFee: '₹100/- (SC/ST)',
        femaleFee: '₹250/- (OBC)',
        category: 'west-bengal',
        categoryTag: 'WB Primary TET, WBBPE, Primary Teacher',
        importantDates: {
          startDate: new Date().toISOString().split('T')[0],
          lastDate: '25/08/2026',
          examDate: 'December 2026',
          notificationDate: new Date().toISOString().split('T')[0]
        }
      }));
    } else if (presetType === 'wbpsc') {
      setFormData(prev => ({
        ...prev,
        title: prev.title || 'WBPSC Miscellaneous Services Exam 2026 – Apply Online',
        organization: 'West Bengal Public Service Commission (WBPSC)',
        vacancy: '500+ Posts',
        qualification: 'Graduate Degree in Any Stream from Recognized University',
        ageLimit: '20 to 39 Years',
        salary: 'Pay Level-10 (₹32,100 - ₹82,900/-)',
        applicationFee: '₹160/- (General/OBC)',
        scStFee: 'Free / Exempted',
        femaleFee: '₹160/-',
        category: 'west-bengal',
        categoryTag: 'WBPSC, Graduate Jobs, West Bengal Govt',
        importantDates: {
          startDate: new Date().toISOString().split('T')[0],
          lastDate: '10/09/2026',
          examDate: 'Prelims 2026',
          notificationDate: new Date().toISOString().split('T')[0]
        }
      }));
    }
    setShowPresetsMenu(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-full overflow-x-hidden bg-white rounded-lg border border-slate-300 shadow-xl font-sans text-slate-800">
      
      {/* 1. TOP HEADER & MODE SWITCHER BAR */}
      <div className="sticky top-0 z-30 bg-slate-900 text-white px-3 sm:px-4 py-2 border-b border-slate-800 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar shadow-md">
        
        {/* Left Control Group */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* WordPress Logo */}
          <div className="w-7 h-7 rounded-full bg-[#075BB5] text-white flex items-center justify-center font-serif font-black text-xs shadow-sm">
            W
          </div>

          {/* Mode Selector Pill: [ Gutenberg ] [ Classic ] [ HTML ] */}
          <div className="bg-slate-800 p-0.5 rounded-lg border border-slate-700 flex items-center text-xs font-bold">
            <button
              type="button"
              onClick={() => setEditorMode('gutenberg')}
              className={`px-2 py-1 rounded-md transition ${
                editorMode === 'gutenberg' ? 'bg-[#075BB5] text-white shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              Gutenberg
            </button>
            <button
              type="button"
              onClick={() => setEditorMode('classic')}
              className={`px-2 py-1 rounded-md transition ${
                editorMode === 'classic' ? 'bg-[#075BB5] text-white shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              Classic
            </button>
            <button
              type="button"
              onClick={() => setEditorMode('code')}
              className={`px-2 py-1 rounded-md transition ${
                editorMode === 'code' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              HTML
            </button>
          </div>

          {/* Block Inserter Toggle (+ Block) */}
          {editorMode === 'gutenberg' && (
            <button
              type="button"
              onClick={() => setShowBlockInserter(!showBlockInserter)}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition flex items-center gap-1 min-h-[36px] ${
                showBlockInserter ? 'bg-[#075BB5] text-white' : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              }`}
              title="Add Gutenberg Block"
            >
              <Plus className="w-4 h-4 text-blue-400" />
              <span>Block</span>
            </button>
          )}

          {/* Quick Presets Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowPresetsMenu(!showPresetsMenu)}
              className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold rounded-md flex items-center gap-1 transition min-h-[36px]"
              title="1-Tap Auto-fill WB Job Templates"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Template</span>
              <span className="sm:hidden">Preset</span>
            </button>

            {showPresetsMenu && (
              <div className="absolute top-full left-0 mt-1 w-64 bg-slate-900 border border-slate-700 rounded-lg shadow-2xl z-50 p-2 space-y-1 text-xs text-white">
                <span className="font-bold text-[10px] text-amber-400 uppercase tracking-wider block px-2 py-1 border-b border-slate-800">
                  ⚡ 1-Tap Auto-fill WB Job Templates
                </span>
                <button
                  type="button"
                  onClick={() => applyPresetTemplate('wb-police')}
                  className="w-full text-left p-2 hover:bg-slate-800 text-blue-300 rounded font-semibold flex items-center gap-2"
                >
                  <span>🚔 WB Police Constable 2026</span>
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetTemplate('railway')}
                  className="w-full text-left p-2 hover:bg-slate-800 text-emerald-300 rounded font-semibold flex items-center gap-2"
                >
                  <span>🚂 Railway Group D & NTPC</span>
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetTemplate('wb-tet')}
                  className="w-full text-left p-2 hover:bg-slate-800 text-amber-300 rounded font-semibold flex items-center gap-2"
                >
                  <span>🏫 WB Primary TET 2026</span>
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetTemplate('wbpsc')}
                  className="w-full text-left p-2 hover:bg-slate-800 text-purple-300 rounded font-semibold flex items-center gap-2"
                >
                  <span>📝 WBPSC Miscellaneous</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Control Group */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowLivePreviewModal(true)}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold rounded-md flex items-center gap-1 transition min-h-[36px]"
          >
            <Eye className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Preview</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const draftData = { ...formData, published: false };
              onSave(draftData);
            }}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold rounded-md transition hidden sm:inline-block min-h-[36px]"
          >
            Draft
          </button>

          <button
            type="button"
            onClick={() => setShowRightSidebar(!showRightSidebar)}
            className={`p-2 rounded-md border border-slate-700 text-slate-200 transition hidden md:block min-h-[36px] ${
              showRightSidebar ? 'bg-[#075BB5]' : 'bg-slate-800 hover:bg-slate-700'
            }`}
            title="Toggle Post Settings Sidebar"
          >
            <Settings className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs font-bold rounded-md transition min-h-[36px]"
          >
            Close
          </button>

          <button
            type="submit"
            className="px-3 sm:px-4 py-1 bg-[#075BB5] hover:bg-[#083B7A] text-white text-xs font-bold rounded-md shadow-sm flex items-center gap-1.5 transition min-h-[36px]"
          >
            <Save className="w-4 h-4" /> {formData.published ? 'Publish' : 'Save'}
          </button>
        </div>
      </div>

      {/* 2. HORIZONTALLY SCROLLABLE MOBILE TABS BAR (MOBILE ONLY - < md) */}
      <div className="md:hidden bg-slate-100 border-b border-slate-200 flex items-center gap-1 overflow-x-auto p-1.5 no-scrollbar">
        <button
          type="button"
          onClick={() => setMobileActiveTab('editor')}
          className={`px-3 py-2 text-xs font-bold rounded-md whitespace-nowrap transition flex items-center gap-1.5 shrink-0 min-h-[40px] ${
            mobileActiveTab === 'editor' ? 'bg-[#075BB5] text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200 bg-white border border-slate-200'
          }`}
        >
          <FileText className="w-3.5 h-3.5" /> Post Editor
        </button>

        <button
          type="button"
          onClick={() => setMobileActiveTab('fields')}
          className={`px-3 py-2 text-xs font-bold rounded-md whitespace-nowrap transition flex items-center gap-1.5 shrink-0 min-h-[40px] ${
            mobileActiveTab === 'fields' ? 'bg-[#075BB5] text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200 bg-white border border-slate-200'
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" /> Specs & Fee
        </button>

        <button
          type="button"
          onClick={() => setMobileActiveTab('dates')}
          className={`px-3 py-2 text-xs font-bold rounded-md whitespace-nowrap transition flex items-center gap-1.5 shrink-0 min-h-[40px] ${
            mobileActiveTab === 'dates' ? 'bg-[#075BB5] text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200 bg-white border border-slate-200'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" /> Dates & Links
        </button>

        <button
          type="button"
          onClick={() => setMobileActiveTab('seo')}
          className={`px-3 py-2 text-xs font-bold rounded-md whitespace-nowrap transition flex items-center gap-1.5 shrink-0 min-h-[40px] ${
            mobileActiveTab === 'seo' ? 'bg-[#075BB5] text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200 bg-white border border-slate-200'
          }`}
        >
          <Globe className="w-3.5 h-3.5" /> SEO & Category
        </button>

        <button
          type="button"
          onClick={() => setMobileActiveTab('settings')}
          className={`px-3 py-2 text-xs font-bold rounded-md whitespace-nowrap transition flex items-center gap-1.5 shrink-0 min-h-[40px] ${
            mobileActiveTab === 'settings' ? 'bg-[#075BB5] text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200 bg-white border border-slate-200'
          }`}
        >
          <Settings className="w-3.5 h-3.5" /> Post Settings
        </button>
      </div>

      {/* 3. MAIN EDITOR CONTENT AREA (RESPONSIVE SPLIT) */}
      <div className="relative flex flex-col md:flex-row min-h-[580px] bg-white w-full max-w-full">
        
        {/* BLOCK INSERTER DRAWER (MODAL / OVERLAY) */}
        {showBlockInserter && (
          <div className="fixed inset-0 sm:absolute sm:inset-auto sm:top-0 sm:left-0 sm:h-full w-full sm:w-80 bg-slate-900/80 sm:bg-slate-50 border-r border-slate-200 p-4 space-y-4 shadow-2xl z-40 overflow-y-auto animate-in slide-in-from-left duration-150">
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <span className="font-extrabold text-xs uppercase tracking-wider text-[#083B7A] flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-[#075BB5]" /> Add Gutenberg Block
                </span>
                <button type="button" onClick={() => setShowBlockInserter(false)} className="p-1 hover:bg-slate-100 rounded text-slate-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* BLOCK LIST */}
              <div className="space-y-3 text-xs">
                
                {/* Standard Blocks */}
                <div>
                  <span className="font-bold text-[10px] text-slate-400 uppercase tracking-wider block mb-1.5">Standard Typography</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => insertBlockSnippet('<p>Enter paragraph text here...</p>')}
                      className="p-2.5 bg-slate-50 border border-slate-200 rounded-md hover:border-[#075BB5] text-left flex flex-col items-center justify-center gap-1 font-bold text-slate-700"
                    >
                      <Type className="w-4 h-4 text-blue-600" />
                      <span>Paragraph</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => insertBlockSnippet('<h2>Heading 2 Title</h2>')}
                      className="p-2.5 bg-slate-50 border border-slate-200 rounded-md hover:border-[#075BB5] text-left flex flex-col items-center justify-center gap-1 font-bold text-slate-700"
                    >
                      <Heading className="w-4 h-4 text-[#075BB5]" />
                      <span>Heading (H2)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => insertBlockSnippet('<ul>\n  <li>List Item 1</li>\n  <li>List Item 2</li>\n</ul>')}
                      className="p-2.5 bg-slate-50 border border-slate-200 rounded-md hover:border-[#075BB5] text-left flex flex-col items-center justify-center gap-1 font-bold text-slate-700"
                    >
                      <List className="w-4 h-4 text-slate-700" />
                      <span>Bullet List</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => insertBlockSnippet('<ol>\n  <li>Step 1</li>\n  <li>Step 2</li>\n</ol>')}
                      className="p-2.5 bg-slate-50 border border-slate-200 rounded-md hover:border-[#075BB5] text-left flex flex-col items-center justify-center gap-1 font-bold text-slate-700"
                    >
                      <ListOrdered className="w-4 h-4 text-emerald-600" />
                      <span>Numbered List</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => insertBlockSnippet('<blockquote>\n  বিশেষ দ্রষ্টব্য: আবেদনপত্র পূরণ করার পূর্বে অফিশিয়াল বিজ্ঞপ্তি ভালো করে পড়ে নিন।\n</blockquote>')}
                      className="p-2.5 bg-slate-50 border border-slate-200 rounded-md hover:border-[#075BB5] text-left flex flex-col items-center justify-center gap-1 font-bold text-slate-700 col-span-2"
                    >
                      <Quote className="w-4 h-4 text-purple-600" />
                      <span>Quote / Highlight Box</span>
                    </button>
                  </div>
                </div>

                {/* Job Notice Blocks */}
                <div>
                  <span className="font-bold text-[10px] text-amber-600 uppercase tracking-wider block mb-1.5">WB Job Notice Special Blocks</span>
                  <div className="space-y-1.5">
                    <button
                      type="button"
                      onClick={() => insertBlockSnippet(`<div style="background-color:#fff8e1; border-left:4px solid #f59e0b; padding:12px; margin:12px 0; border-radius:6px;"><p style="margin:0; font-weight:bold; color:#92400e;">⚠️ গুরুত্বপূর্ণ সতর্কতা (Important Notice):</p><p style="margin:4px 0 0 0; color:#78350f;">অনলাইনে আবেদন করার পূর্বে অফিসিয়াল বিজ্ঞপ্তির লিঙ্ক থেকে সম্পূর্ণ পিডিএফ নোটিশ দেখে নিন।</p></div>`)}
                      className="w-full p-2.5 bg-amber-50 border border-amber-200 rounded-md hover:bg-amber-100 text-left flex items-center gap-2 font-bold text-amber-900"
                    >
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Important Notice Callout</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => insertBlockSnippet(`<table border="1" style="width:100%; border-collapse:collapse; margin:12px 0; font-size:13px;"><thead><tr style="background-color:#083b7a; color:white;"><th style="padding:8px;">পদের নাম (Post Name)</th><th style="padding:8px;">শূন্যপদ (Vacancy)</th><th style="padding:8px;">যোগ্যতা (Qualification)</th></tr></thead><tbody><tr><td style="padding:8px;">${formData.title || 'Constable'}</td><td style="padding:8px;">${formData.vacancy || '10,000+'}</td><td style="padding:8px;">${formData.qualification || '10th Pass'}</td></tr></tbody></table>`)}
                      className="w-full p-2.5 bg-emerald-50 border border-emerald-200 rounded-md hover:bg-emerald-100 text-left flex items-center gap-2 font-bold text-emerald-900"
                    >
                      <Table className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Vacancy Details Table</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => insertBlockSnippet(`<div style="background-color:#f0fdf4; border:1px solid #bbf7d0; padding:12px; border-radius:6px; margin:12px 0;"><h3 style="margin:0 0 6px 0; color:#166534;">🎓 শিক্ষাগত যোগ্যতা ও বয়সসীমা (Eligibility)</h3><p style="margin:0; color:#15803d; font-size:13px;"><b>শিক্ষাগত যোগ্যতা:</b> ${formData.qualification || 'মাধ্যমিক পাশ'}<br/><b>বয়সের সময়সীমা:</b> ${formData.ageLimit || '১৮ থেকে ৩০ বছর'}</p></div>`)}
                      className="w-full p-2.5 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 text-left flex items-center gap-2 font-bold text-blue-900"
                    >
                      <Award className="w-4 h-4 text-[#075BB5] shrink-0" />
                      <span>Eligibility Criteria Box</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => insertBlockSnippet(`<div style="text-align:center; margin:16px 0;"><a href="${formData.applyOnlineUrl || '#'}" target="_blank" style="background-color:#075bb5; color:white; font-weight:bold; padding:12px 24px; border-radius:6px; text-decoration:none; display:inline-block; box-shadow:0 2px 4px rgba(0,0,0,0.2);">👉 অনলাইনে সরাসরি আবেদন করুন (Apply Online Here)</a></div>`)}
                      className="w-full p-2.5 bg-slate-900 text-white rounded-md hover:bg-slate-800 text-left flex items-center gap-2 font-bold"
                    >
                      <ExternalLink className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Apply Online Button</span>
                    </button>
                  </div>
                </div>

                {/* Media & Custom HTML */}
                <div>
                  <span className="font-bold text-[10px] text-slate-400 uppercase tracking-wider block mb-1.5">Embeds & Code</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        const url = prompt('Enter Image URL:', 'https://');
                        if (url) insertBlockSnippet(`<p><img src="${url}" alt="Job Notice" style="max-width:100%; border-radius:6px; margin:10px 0;" /></p>`);
                      }}
                      className="p-2.5 bg-slate-50 border border-slate-200 rounded-md hover:border-[#075BB5] text-left flex flex-col items-center justify-center gap-1 font-bold text-slate-700"
                    >
                      <ImageIcon className="w-4 h-4 text-sky-600" />
                      <span>Image</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => insertBlockSnippet('<div class="custom-html-block">\n  <!-- Enter custom HTML or YouTube Embed -->\n</div>')}
                      className="p-2.5 bg-slate-50 border border-slate-200 rounded-md hover:border-[#075BB5] text-left flex flex-col items-center justify-center gap-1 font-bold text-slate-700"
                    >
                      <Code className="w-4 h-4 text-slate-800" />
                      <span>Custom HTML</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* 3A. POST EDITOR TAB / MAIN DOCUMENT CANVAS */}
        <div className={`flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-5 overflow-y-auto w-full max-w-full ${
          mobileActiveTab === 'editor' ? 'block' : 'hidden md:block'
        }`}>
          
          {/* TITLE & PERMALINK CARD */}
          <div className="space-y-2 border-b border-slate-200 pb-4">
            <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider">
              Job / Post Title (চাকরির শিরোনাম)
            </label>
            <input
              type="text"
              required
              value={formData.title || ''}
              onChange={e => handleTitleChange(e.target.value)}
              placeholder="Add title / যেমন: পশ্চিমবঙ্গ পুলিশ কনস্টেবল নিয়োগ ২০২৬..."
              className="w-full text-lg sm:text-2xl lg:text-3xl font-extrabold text-slate-900 border border-slate-300 focus:border-[#075BB5] rounded-lg p-3 outline-none shadow-xs font-sans placeholder:text-slate-300 min-h-[50px]"
            />

            {/* PERMALINK SLUG */}
            <div className="text-xs text-slate-600 flex items-center gap-1 flex-wrap pt-1 bg-slate-50 p-2 rounded-md border border-slate-200">
              <span className="font-bold text-slate-700">Permalink:</span>
              <span className="text-slate-400 font-mono text-[11px] shrink-0">wbmocktest.in/jobs/</span>
              <input
                type="text"
                value={formData.slug || ''}
                onChange={e => setFormData({ ...formData, slug: e.target.value })}
                className="font-mono text-blue-700 underline bg-white px-2 py-1 border border-blue-200 rounded outline-none text-xs flex-1 min-w-[150px]"
              />
            </div>
          </div>

          {/* GUTENBERG TOOLBAR BASED ON EDITOR MODE */}
          {editorMode === 'gutenberg' && (
            <div className="bg-slate-900 text-white p-2 rounded-lg shadow-md flex items-center gap-1.5 flex-wrap text-xs">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">Block Tools:</span>
              
              <button
                type="button"
                onClick={() => insertBlockSnippet('<b>Bold Text</b>')}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded font-bold flex items-center gap-1 border border-slate-700"
                title="Bold"
              >
                <Bold className="w-3.5 h-3.5" /> Bold
              </button>
              
              <button
                type="button"
                onClick={() => insertBlockSnippet('<i>Italic Text</i>')}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded italic flex items-center gap-1 border border-slate-700"
                title="Italic"
              >
                <Italic className="w-3.5 h-3.5" /> Italic
              </button>

              <button
                type="button"
                onClick={() => {
                  const url = prompt('Insert Link URL:', 'https://');
                  if (url) insertBlockSnippet(`<a href="${url}" target="_blank" style="color:#075bb5; font-weight:bold;">Link Text</a>`);
                }}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded text-sky-400 font-semibold flex items-center gap-1 border border-slate-700"
                title="Insert Link"
              >
                <Link2 className="w-3.5 h-3.5" /> Link
              </button>

              <div className="h-4 w-px bg-slate-700 hidden sm:block" />

              <button
                type="button"
                onClick={() => insertBlockSnippet('<h2>Heading Title</h2>')}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded text-amber-400 font-bold border border-slate-700"
              >
                H2
              </button>

              <button
                type="button"
                onClick={() => insertBlockSnippet('<h3>Subheading Title</h3>')}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded text-amber-400 font-bold border border-slate-700"
              >
                H3
              </button>

              <div className="h-4 w-px bg-slate-700" />

              <button
                type="button"
                onClick={() => insertBlockSnippet('<ul>\n  <li>Bulleted List Item</li>\n</ul>')}
                className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-200"
                title="Bulleted List"
              >
                <List className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => insertBlockSnippet('<ol>\n  <li>Numbered List Item</li>\n</ol>')}
                className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-200"
                title="Numbered List"
              >
                <ListOrdered className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => insertBlockSnippet('<blockquote>Quote text here...</blockquote>')}
                className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-purple-300"
                title="Quote"
              >
                <Quote className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => insertBlockSnippet('<table border="1" style="width:100%; border-collapse:collapse; margin:10px 0;"><tr style="background:#075bb5; color:white;"><th style="padding:6px;">Header 1</th><th style="padding:6px;">Header 2</th></tr><tr><td style="padding:6px;">Data 1</td><td style="padding:6px;">Data 2</td></tr></table>')}
                className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-emerald-300"
                title="Table"
              >
                <Table className="w-3.5 h-3.5" />
              </button>

              <div className="h-4 w-px bg-slate-700" />

              <button
                type="button"
                onClick={() => setShowBlockInserter(true)}
                className="px-3 py-1 bg-[#075BB5] hover:bg-blue-600 text-white rounded-md font-bold text-xs flex items-center gap-1 shadow-xs ml-auto"
              >
                <Plus className="w-3.5 h-3.5" /> Add Block
              </button>
            </div>
          )}

          {editorMode === 'classic' && (
            <div className="bg-slate-100 p-2 rounded-lg border border-slate-300 flex items-center gap-1.5 flex-wrap text-xs font-medium text-slate-700">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-1">Classic Formatting:</span>
              <button type="button" onClick={() => insertBlockSnippet('<b>Bold Text</b>')} className="px-2.5 py-1 bg-white hover:bg-slate-200 border rounded font-bold">B</button>
              <button type="button" onClick={() => insertBlockSnippet('<i>Italic Text</i>')} className="px-2.5 py-1 bg-white hover:bg-slate-200 border rounded italic">I</button>
              <button type="button" onClick={() => insertBlockSnippet('<u>Underlined</u>')} className="px-2.5 py-1 bg-white hover:bg-slate-200 border rounded underline">U</button>
              <button type="button" onClick={() => insertBlockSnippet('<ul>\n  <li>List Item</li>\n</ul>')} className="px-2.5 py-1 bg-white hover:bg-slate-200 border rounded">• Bullet List</button>
              <button type="button" onClick={() => insertBlockSnippet('<ol>\n  <li>Numbered Item</li>\n</ol>')} className="px-2.5 py-1 bg-white hover:bg-slate-200 border rounded">1. Numbered List</button>
              <button type="button" onClick={() => insertBlockSnippet('<table border="1" style="width:100%; border-collapse:collapse; margin:10px 0;"><tr style="background:#075bb5; color:white;"><th style="padding:6px;">Header 1</th><th style="padding:6px;">Header 2</th></tr><tr><td style="padding:6px;">Data 1</td><td style="padding:6px;">Data 2</td></tr></table>')} className="px-2.5 py-1 bg-white hover:bg-slate-200 border rounded text-emerald-700 font-bold"> Insert Table</button>
            </div>
          )}

          {editorMode === 'code' && (
            <div className="bg-slate-950 text-emerald-400 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between text-xs font-mono">
              <span className="font-bold">HTML & Gutenberg Source Code Mode (&lt;/&gt;)</span>
              <span className="text-slate-500 text-[11px]">Direct Markup Editing</span>
            </div>
          )}

          {/* MAIN CONTENT TEXTAREA */}
          <div className="min-h-[300px]">
            <textarea
              rows={editorMode === 'code' ? 18 : 14}
              value={formData.shortInfo || ''}
              onChange={e => setFormData({ ...formData, shortInfo: e.target.value })}
              placeholder={
                editorMode === 'code' 
                  ? "<!-- Write HTML or Gutenberg block markup here -->\n<div class=\"job-notice\">\n  <h2>West Bengal Job Notice</h2>\n</div>"
                  : "Type / to choose a block or start writing post details here..."
              }
              className={`w-full h-full p-4 text-base leading-relaxed border rounded-lg outline-none transition shadow-xs ${
                editorMode === 'code'
                  ? 'bg-slate-950 text-emerald-300 font-mono border-slate-800 focus:border-emerald-500'
                  : 'bg-white text-slate-900 border-slate-300 focus:border-[#075BB5] font-sans'
              }`}
            />
          </div>

          {/* LARGE BOTTOM "+ ADD BLOCK" BUTTON */}
          <button
            type="button"
            onClick={() => setShowBlockInserter(true)}
            className="w-full py-3 bg-slate-50 hover:bg-blue-50/50 border-2 border-dashed border-slate-300 hover:border-[#075BB5] text-[#075BB5] font-bold text-xs rounded-lg transition flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Gutenberg Block (Paragraph, Table, Warning Box, Links)</span>
          </button>

        </div>

        {/* 3B. SPECS & FEE TAB (MOBILE TAB - < md) */}
        {mobileActiveTab === 'fields' && (
          <div className="md:hidden flex-1 p-4 space-y-4 bg-slate-50 text-xs w-full">
            <span className="font-extrabold text-sm text-[#083B7A] block border-b border-slate-200 pb-2 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-[#075BB5]" /> Job Specifications & Fees Form
            </span>
            
            <div className="space-y-3 bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Organization (সংস্থা / নিয়োগকারী)</label>
                <input
                  type="text"
                  value={formData.organization || ''}
                  onChange={e => setFormData({ ...formData, organization: e.target.value })}
                  placeholder="e.g. West Bengal Police Recruitment Board (WBPRB)"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Post Name (পদের নাম)</label>
                <input
                  type="text"
                  value={formData.categoryTag || ''}
                  onChange={e => setFormData({ ...formData, categoryTag: e.target.value })}
                  placeholder="e.g. Constable / Lady Constable"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Total Vacancy (মোট শূন্যপদ)</label>
                <input
                  type="text"
                  value={formData.vacancy || ''}
                  onChange={e => setFormData({ ...formData, vacancy: e.target.value })}
                  placeholder="e.g. 10,250+ Posts"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base font-bold text-[#F97316]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Qualification (শিক্ষাগত যোগ্যতা)</label>
                <input
                  type="text"
                  value={formData.qualification || ''}
                  onChange={e => setFormData({ ...formData, qualification: e.target.value })}
                  placeholder="e.g. Madhyamik (10th) Passed"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Age Limit (বয়সের সময়সীমা)</label>
                <input
                  type="text"
                  value={formData.ageLimit || ''}
                  onChange={e => setFormData({ ...formData, ageLimit: e.target.value })}
                  placeholder="e.g. 18 to 30 Years (Relaxation for SC/ST)"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Salary Scale (বেতনক্রম)</label>
                <input
                  type="text"
                  value={formData.salary || ''}
                  onChange={e => setFormData({ ...formData, salary: e.target.value })}
                  placeholder="e.g. Pay Level 6 (₹22,700 - ₹58,500/-)"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">General / OBC Application Fee (আবেদন ফি)</label>
                <input
                  type="text"
                  value={formData.applicationFee || ''}
                  onChange={e => setFormData({ ...formData, applicationFee: e.target.value })}
                  placeholder="e.g. ₹170/- (UR/OBC)"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">SC / ST Application Fee</label>
                <input
                  type="text"
                  value={(formData as any).scStFee || ''}
                  onChange={e => setFormData({ ...formData, scStFee: e.target.value } as any)}
                  placeholder="e.g. ₹20/- (Processing Fee Only)"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Female Application Fee</label>
                <input
                  type="text"
                  value={(formData as any).femaleFee || ''}
                  onChange={e => setFormData({ ...formData, femaleFee: e.target.value } as any)}
                  placeholder="e.g. Exempted / ₹170/-"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>
            </div>
          </div>
        )}

        {/* 3C. DATES & LINKS TAB (MOBILE TAB - < md) */}
        {mobileActiveTab === 'dates' && (
          <div className="md:hidden flex-1 p-4 space-y-4 bg-slate-50 text-xs w-full">
            <span className="font-extrabold text-sm text-[#083B7A] block border-b border-slate-200 pb-2 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#075BB5]" /> Important Dates & Links Form
            </span>
            
            <div className="space-y-3 bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Notification Date (বিজ্ঞপ্তির তারিখ)</label>
                <input
                  type="text"
                  value={formData.importantDates?.notificationDate || ''}
                  onChange={e => setFormData({
                    ...formData,
                    importantDates: { ...formData.importantDates!, notificationDate: e.target.value }
                  })}
                  placeholder="e.g. 15/07/2026"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Application Start Date (আবেদন শুরুর তারিখ)</label>
                <input
                  type="text"
                  value={formData.importantDates?.startDate || ''}
                  onChange={e => setFormData({
                    ...formData,
                    importantDates: { ...formData.importantDates!, startDate: e.target.value }
                  })}
                  placeholder="e.g. 01/08/2026"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Last Date (আবেদনের শেষ তারিখ)</label>
                <input
                  type="text"
                  value={formData.importantDates?.lastDate || ''}
                  onChange={e => setFormData({
                    ...formData,
                    importantDates: { ...formData.importantDates!, lastDate: e.target.value }
                  })}
                  placeholder="e.g. 30/08/2026"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base font-bold text-red-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Exam Date (পরীক্ষার তারিখ)</label>
                <input
                  type="text"
                  value={formData.importantDates?.examDate || ''}
                  onChange={e => setFormData({
                    ...formData,
                    importantDates: { ...formData.importantDates!, examDate: e.target.value }
                  })}
                  placeholder="e.g. December 2026 / Notified Soon"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              <div className="pt-2 border-t border-slate-200 space-y-3">
                <span className="font-extrabold text-xs text-slate-800 uppercase block">Official Web Links</span>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Apply Online URL (অনলাইনে আবেদন লিঙ্ক)</label>
                  <input
                    type="text"
                    value={formData.applyOnlineUrl || ''}
                    onChange={e => setFormData({ ...formData, applyOnlineUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full p-3 border border-slate-300 rounded-md bg-white text-base font-mono text-blue-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Official Notification PDF URL (অফিসিয়াল নোটিশ)</label>
                  <input
                    type="text"
                    value={formData.notificationPdfUrl || ''}
                    onChange={e => setFormData({ ...formData, notificationPdfUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full p-3 border border-slate-300 rounded-md bg-white text-base font-mono text-emerald-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Official Website URL (অফিসিয়াল ওয়েবসাইট)</label>
                  <input
                    type="text"
                    value={formData.officialWebsite || ''}
                    onChange={e => setFormData({ ...formData, officialWebsite: e.target.value })}
                    placeholder="https://..."
                    className="w-full p-3 border border-slate-300 rounded-md bg-white text-base font-mono text-slate-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Admit Card URL</label>
                  <input
                    type="text"
                    value={formData.admitCardUrl || ''}
                    onChange={e => setFormData({ ...formData, admitCardUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full p-3 border border-slate-300 rounded-md bg-white text-base font-mono text-slate-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Result URL</label>
                  <input
                    type="text"
                    value={formData.resultUrl || ''}
                    onChange={e => setFormData({ ...formData, resultUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full p-3 border border-slate-300 rounded-md bg-white text-base font-mono text-slate-700"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3D. SEO & CATEGORY TAB (MOBILE TAB - < md) */}
        {mobileActiveTab === 'seo' && (
          <div className="md:hidden flex-1 p-4 space-y-4 bg-slate-50 text-xs w-full">
            <span className="font-extrabold text-sm text-[#083B7A] block border-b border-slate-200 pb-2 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-purple-600" /> SEO, Category & Search Preview
            </span>
            
            <div className="space-y-3 bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Job Category</label>
                <select
                  value={formData.category || 'west-bengal'}
                  onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base font-bold text-slate-900"
                >
                  <option value="west-bengal">West Bengal Govt Job (পশ্চিমবঙ্গ চাকরি)</option>
                  <option value="central">Central Govt Job (কেন্দ্রীয় চাকরি)</option>
                  <option value="other">Other Govt Job (অন্যান্য সংস্থান)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Tags (কমা দিয়ে লিখুন)</label>
                <input
                  type="text"
                  value={formData.categoryTag || ''}
                  onChange={e => setFormData({ ...formData, categoryTag: e.target.value })}
                  placeholder="WB Police, Railway, SSC, 10th Pass"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">SEO Meta Title</label>
                <input
                  type="text"
                  value={formData.seoTitle || ''}
                  onChange={e => setFormData({ ...formData, seoTitle: e.target.value })}
                  placeholder="SEO Search Title"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Focus Keyword</label>
                <input
                  type="text"
                  value={formData.focusKeyword || ''}
                  onChange={e => setFormData({ ...formData, focusKeyword: e.target.value })}
                  placeholder="e.g. WB Police Constable 2026"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Meta Description</label>
                <textarea
                  rows={3}
                  value={formData.seoDescription || ''}
                  onChange={e => setFormData({ ...formData, seoDescription: e.target.value })}
                  placeholder="Search description excerpt for Google"
                  className="w-full p-3 border border-slate-300 rounded-md bg-white text-base text-slate-900"
                />
              </div>

              {/* GOOGLE SEARCH PREVIEW BOX */}
              <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
                <span className="font-extrabold text-[11px] text-slate-400 uppercase tracking-wider block flex items-center gap-1">
                  <Search className="w-3.5 h-3.5 text-blue-600" /> Google Search Preview
                </span>
                <div className="bg-white p-3 rounded-md border border-slate-200 font-sans space-y-0.5">
                  <div className="text-[12px] text-emerald-800 font-medium truncate">
                    https://wbmocktest.in › jobs › {formData.slug || 'job-notice'}
                  </div>
                  <div className="text-base text-blue-700 font-bold hover:underline cursor-pointer line-clamp-1">
                    {formData.seoTitle || formData.title || 'Job Post Title | WBMockTest'}
                  </div>
                  <div className="text-xs text-slate-600 line-clamp-2 leading-snug">
                    {formData.seoDescription || formData.shortInfo?.replace(/<[^>]*>?/gm, '') || 'Online application notice details, eligibility criteria, vacancy, and last date.'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3E. POST SETTINGS TAB (MOBILE FULL-WIDTH TAB OR DESKTOP SIDEBAR) */}
        <div className={`w-full md:w-80 bg-slate-50 border-l border-slate-200 flex flex-col z-10 shrink-0 text-xs ${
          mobileActiveTab === 'settings' ? 'block' : 'hidden md:block'
        }`}>
          
          {/* SIDEBAR HEADER TABS (POST vs BLOCK) */}
          <div className="flex items-center border-b border-slate-200 bg-white sticky top-0 z-10">
            <button
              type="button"
              onClick={() => setSidebarTab('post')}
              className={`flex-1 py-3 font-bold text-center border-b-2 transition ${
                sidebarTab === 'post' ? 'border-[#075BB5] text-[#075BB5] bg-blue-50/30' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Post Settings
            </button>
            <button
              type="button"
              onClick={() => setSidebarTab('block')}
              className={`flex-1 py-3 font-bold text-center border-b-2 transition ${
                sidebarTab === 'block' ? 'border-[#075BB5] text-[#075BB5] bg-blue-50/30' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Block Inspector
            </button>
          </div>

          {/* TAB 1: POST SETTINGS ACCORDIONS */}
          {sidebarTab === 'post' && (
            <div className="divide-y divide-slate-200 overflow-y-auto max-h-[600px] p-2 space-y-2">
              
              {/* 1. STATUS & SCHEDULE */}
              <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setStatusOpen(!statusOpen)}
                  className="w-full p-3 flex items-center justify-between font-extrabold text-slate-800 hover:bg-slate-50 text-left"
                >
                  <span className="flex items-center gap-2 text-xs">
                    <Globe className="w-4 h-4 text-[#075BB5]" /> Status & Schedule
                  </span>
                  {statusOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                </button>

                {statusOpen && (
                  <div className="p-3 pt-0 space-y-2.5 border-t border-slate-100">
                    <div className="flex items-center justify-between pt-2">
                      <span className="font-bold text-slate-700">Post Visibility:</span>
                      <select
                        value={formData.published ? 'published' : 'draft'}
                        onChange={e => setFormData({ ...formData, published: e.target.value === 'published' })}
                        className="p-1.5 border border-slate-300 rounded font-bold text-slate-900 bg-white"
                      >
                        <option value="published">Public Live</option>
                        <option value="draft">Draft Mode</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 text-[11px] mb-1">
                        Schedule Automatic Publish:
                      </label>
                      <input
                        type="datetime-local"
                        value={formData.schedulePublishDate || ''}
                        onChange={e => setFormData({ ...formData, schedulePublishDate: e.target.value })}
                        className="w-full p-2 border border-slate-300 rounded font-mono text-xs bg-white"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-bold text-slate-700">Homepage Order:</span>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={formData.displayOrder ?? 1}
                        onChange={e => setFormData({ ...formData, displayOrder: parseInt(e.target.value) || 1 })}
                        className="w-20 p-1.5 border border-slate-300 rounded text-center font-bold bg-white"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 2. CATEGORIES & TAGS */}
              <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setCategoriesOpen(!categoriesOpen)}
                  className="w-full p-3 flex items-center justify-between font-extrabold text-slate-800 hover:bg-slate-50 text-left"
                >
                  <span className="flex items-center gap-2 text-xs">
                    <Tag className="w-4 h-4 text-[#075BB5]" /> Categories & Tags
                  </span>
                  {categoriesOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                </button>

                {categoriesOpen && (
                  <div className="p-3 pt-0 space-y-2.5 border-t border-slate-100">
                    <div className="pt-2">
                      <label className="block font-bold text-slate-700 mb-1">Category</label>
                      <select
                        value={formData.category || 'west-bengal'}
                        onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                        className="w-full p-2 border border-slate-300 rounded font-bold text-slate-900 bg-white"
                      >
                        <option value="west-bengal">West Bengal Govt Job</option>
                        <option value="central">Central Govt Job</option>
                        <option value="other">Other Govt Job</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Tags (comma separated)</label>
                      <input
                        type="text"
                        value={formData.categoryTag || ''}
                        onChange={e => setFormData({ ...formData, categoryTag: e.target.value })}
                        placeholder="WB Police, Railway, SSC, 10th Pass"
                        className="w-full p-2 border border-slate-300 rounded bg-white text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 3. JOB SPECIFICATIONS */}
              <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setJobSpecsOpen(!jobSpecsOpen)}
                  className="w-full p-3 flex items-center justify-between font-extrabold text-slate-800 hover:bg-slate-50 text-left"
                >
                  <span className="flex items-center gap-2 text-xs">
                    <Briefcase className="w-4 h-4 text-blue-600" /> Job Specifications
                  </span>
                  {jobSpecsOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                </button>

                {jobSpecsOpen && (
                  <div className="p-3 pt-0 space-y-2 border-t border-slate-100">
                    <div className="pt-2">
                      <label className="block font-bold text-slate-700">Organization</label>
                      <input
                        type="text"
                        value={formData.organization || ''}
                        onChange={e => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="e.g. WBPRB"
                        className="w-full p-1.5 border border-slate-300 rounded bg-white text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700">Vacancy</label>
                      <input
                        type="text"
                        value={formData.vacancy || ''}
                        onChange={e => setFormData({ ...formData, vacancy: e.target.value })}
                        placeholder="e.g. 10,250+ Posts"
                        className="w-full p-1.5 border border-slate-300 rounded font-bold text-[#F97316] bg-white text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700">Qualification</label>
                      <input
                        type="text"
                        value={formData.qualification || ''}
                        onChange={e => setFormData({ ...formData, qualification: e.target.value })}
                        placeholder="e.g. Madhyamik (10th) Pass"
                        className="w-full p-1.5 border border-slate-300 rounded bg-white text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700">Age Limit</label>
                      <input
                        type="text"
                        value={formData.ageLimit || ''}
                        onChange={e => setFormData({ ...formData, ageLimit: e.target.value })}
                        placeholder="e.g. 18 to 30 Years"
                        className="w-full p-1.5 border border-slate-300 rounded bg-white text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700">Salary</label>
                      <input
                        type="text"
                        value={formData.salary || ''}
                        onChange={e => setFormData({ ...formData, salary: e.target.value })}
                        placeholder="e.g. Pay Level 6"
                        className="w-full p-1.5 border border-slate-300 rounded bg-white text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 4. SEO SETTINGS */}
              <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setSeoOpen(!seoOpen)}
                  className="w-full p-3 flex items-center justify-between font-extrabold text-slate-800 hover:bg-slate-50 text-left"
                >
                  <span className="flex items-center gap-2 text-xs">
                    <Globe className="w-4 h-4 text-purple-600" /> SEO Settings
                  </span>
                  {seoOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                </button>

                {seoOpen && (
                  <div className="p-3 pt-0 space-y-2 border-t border-slate-100">
                    <div className="pt-2">
                      <label className="block font-bold text-slate-700">SEO Title</label>
                      <input
                        type="text"
                        value={formData.seoTitle || ''}
                        onChange={e => setFormData({ ...formData, seoTitle: e.target.value })}
                        placeholder="SEO Title"
                        className="w-full p-1.5 border border-slate-300 rounded font-bold bg-white text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700">Meta Description</label>
                      <textarea
                        rows={2}
                        value={formData.seoDescription || ''}
                        onChange={e => setFormData({ ...formData, seoDescription: e.target.value })}
                        placeholder="Search description"
                        className="w-full p-1.5 border border-slate-300 rounded bg-white text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 5. FEATURED BADGES */}
              <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setFeaturedOpen(!featuredOpen)}
                  className="w-full p-3 flex items-center justify-between font-extrabold text-slate-800 hover:bg-slate-50 text-left"
                >
                  <span className="flex items-center gap-2 text-xs">
                    <Sparkles className="w-4 h-4 text-amber-500" /> Featured Badges & Badging
                  </span>
                  {featuredOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                </button>

                {featuredOpen && (
                  <div className="p-3 pt-0 space-y-2 border-t border-slate-100">
                    <label className="flex items-center gap-2 font-bold cursor-pointer pt-2">
                      <input
                        type="checkbox"
                        checked={formData.isNew ?? true}
                        onChange={e => setFormData({ ...formData, isNew: e.target.checked })}
                        className="w-4 h-4 text-[#075BB5]"
                      />
                      <span>Show "NEW" Badge on Homepage</span>
                    </label>

                    <label className="flex items-center gap-2 font-bold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isHot ?? false}
                        onChange={e => setFormData({ ...formData, isHot: e.target.checked })}
                        className="w-4 h-4 text-[#075BB5]"
                      />
                      <span>Highlight "HOT" Badge</span>
                    </label>

                    <label className="flex items-center gap-2 font-bold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isFeatured ?? false}
                        onChange={e => setFormData({ ...formData, isFeatured: e.target.checked })}
                        className="w-4 h-4 text-[#075BB5]"
                      />
                      <span>Pin as "FEATURED" Top Job</span>
                    </label>

                    <label className="flex items-center gap-2 font-bold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isUrgent ?? false}
                        onChange={e => setFormData({ ...formData, isUrgent: e.target.checked })}
                        className="w-4 h-4 text-red-600"
                      />
                      <span className="text-red-600">Mark "URGENT" Notice</span>
                    </label>

                    <label className="flex items-center gap-2 font-bold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isExpired ?? false}
                        onChange={e => setFormData({ ...formData, isExpired: e.target.checked })}
                        className="w-4 h-4 text-slate-500"
                      />
                      <span className="text-slate-500">Mark "EXPIRED" Job</span>
                    </label>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 2: BLOCK INSPECTOR */}
          {sidebarTab === 'block' && (
            <div className="p-4 space-y-3 text-slate-600">
              <span className="font-bold text-xs text-slate-800 uppercase block">Active Gutenberg Block Inspector</span>
              <p className="text-xs">
                Select a block inside the document canvas to customize its typography, colors, padding, and layout attributes.
              </p>
              <div className="bg-white p-3 border border-slate-200 rounded-lg space-y-2">
                <span className="font-bold text-slate-700 block">Text Size</span>
                <select className="w-full p-2 border border-slate-300 rounded text-xs font-medium">
                  <option>Normal (16px)</option>
                  <option>Medium (18px)</option>
                  <option>Large (24px)</option>
                  <option>Huge (36px)</option>
                </select>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* 4. LIVE DEVICE PREVIEW MODAL */}
      {showLivePreviewModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="bg-slate-900 text-white px-5 py-3 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <span className="font-bold text-sm">Gutenberg Live Device Preview</span>
                
                {/* Device Switcher */}
                <div className="flex items-center bg-slate-800 rounded-lg p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('desktop')}
                    className={`px-2.5 py-1 rounded-md font-bold flex items-center gap-1 ${
                      previewDevice === 'desktop' ? 'bg-[#075BB5] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" /> Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('tablet')}
                    className={`px-2.5 py-1 rounded-md font-bold flex items-center gap-1 ${
                      previewDevice === 'tablet' ? 'bg-[#075BB5] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Tablet className="w-3.5 h-3.5" /> Tablet
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('mobile')}
                    className={`px-2.5 py-1 rounded-md font-bold flex items-center gap-1 ${
                      previewDevice === 'mobile' ? 'bg-[#075BB5] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" /> Mobile
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowLivePreviewModal(false)}
                className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Device Container */}
            <div className="p-4 sm:p-6 bg-slate-100 flex-1 overflow-y-auto flex justify-center">
              <div
                className={`bg-white shadow-xl rounded-lg p-5 sm:p-6 space-y-4 border border-slate-200 transition-all ${
                  previewDevice === 'mobile' ? 'w-[380px]' : previewDevice === 'tablet' ? 'w-[640px]' : 'w-full'
                }`}
              >
                <div className="border-b border-slate-200 pb-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#075BB5] text-white font-bold text-[10px] px-2 py-0.5 rounded uppercase">
                      {formData.categoryTag || 'West Bengal Job'}
                    </span>
                    {formData.isNew && (
                      <span className="bg-red-600 text-white font-bold text-[10px] px-2 py-0.5 rounded uppercase">
                        NEW
                      </span>
                    )}
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                    {formData.title || 'Untitled Job Post'}
                  </h1>
                  <p className="text-xs text-slate-500 font-medium">
                    Published on {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })} | Organization: <span className="font-bold text-slate-700">{formData.organization || 'Govt Dept'}</span>
                  </p>
                </div>

                {/* SPECIFICATIONS GRID PREVIEW */}
                <div className="grid grid-cols-2 gap-2 bg-blue-50/50 p-3 rounded-lg border border-blue-100 text-xs">
                  <div><span className="text-slate-500">Vacancy:</span> <strong className="text-[#F97316]">{formData.vacancy || 'Check Notice'}</strong></div>
                  <div><span className="text-slate-500">Qualification:</span> <strong>{formData.qualification || '10th Pass'}</strong></div>
                  <div><span className="text-slate-500">Age Limit:</span> <strong>{formData.ageLimit || '18-30 Yrs'}</strong></div>
                  <div><span className="text-slate-500">Last Date:</span> <strong className="text-red-600">{formData.importantDates?.lastDate || 'N/A'}</strong></div>
                </div>

                {/* CONTENT BODY PREVIEW */}
                <div
                  className="prose prose-slate prose-xs max-w-none text-xs leading-relaxed text-slate-800 space-y-2"
                  dangerouslySetInnerHTML={{ __html: formData.shortInfo || '<p>No content provided yet.</p>' }}
                />

                {/* ACTION BUTTONS PREVIEW */}
                <div className="pt-4 border-t flex flex-col sm:flex-row gap-2">
                  {formData.applyOnlineUrl && (
                    <a
                      href={formData.applyOnlineUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2.5 bg-[#075BB5] text-white font-bold text-xs text-center rounded-lg shadow-xs"
                    >
                      👉 Apply Online Here
                    </a>
                  )}
                  {formData.notificationPdfUrl && (
                    <a
                      href={formData.notificationPdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 bg-emerald-600 text-white font-bold text-xs text-center rounded-lg shadow-xs"
                    >
                      📎 Download PDF Notice
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. STICKY BOTTOM FLOATING ACTION DOCK (MOBILE ONLY - < md) */}
      <div className="md:hidden sticky bottom-0 z-30 bg-slate-900 text-white p-2.5 border-t border-slate-800 flex items-center justify-between gap-2 shadow-2xl">
        <button
          type="button"
          onClick={() => {
            const draftData = { ...formData, published: false };
            onSave(draftData);
          }}
          className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-md border border-slate-700 min-h-[44px]"
        >
          Save Draft
        </button>

        <button
          type="button"
          onClick={() => setShowLivePreviewModal(true)}
          className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs rounded-md border border-slate-700 flex items-center gap-1 min-h-[44px]"
        >
          <Eye className="w-4 h-4 text-amber-400" />
          <span>Preview</span>
        </button>

        <button
          type="submit"
          className="flex-1 py-2 bg-[#075BB5] hover:bg-[#083B7A] text-white font-bold text-xs rounded-md shadow-md flex items-center justify-center gap-1.5 min-h-[44px]"
        >
          <Save className="w-4 h-4" />
          <span>{formData.published ? 'Publish' : 'Save Post'}</span>
        </button>
      </div>

    </form>
  );
};
