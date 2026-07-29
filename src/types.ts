export interface JobPostLink {
  title: string;
  url: string;
  badgeText?: string;
  isPrimary?: boolean;
}

export interface JobPost {
  id: string;
  title: string;
  category: 'central' | 'west-bengal' | 'other';
  categoryTag: string; // e.g., 'WB Police', 'SSC Railway', 'TET'
  organization: string;
  vacancy: string;
  shortInfo: string;
  isNew: boolean;
  isHot?: boolean;
  isUrgent?: boolean;
  isExpired?: boolean;
  displayOrder?: number;
  importantDates: {
    startDate: string;
    lastDate: string;
    examDate: string;
  };
  ageLimit: string;
  qualification: string;
  applicationFee: string;
  selectionProcess: string;
  salary: string;
  notificationPdfUrl: string;
  officialWebsite: string;
  applyOnlineUrl: string;
  admitCardUrl?: string;
  resultUrl?: string;
  customLinks?: JobPostLink[];
  published: boolean;
  schedulePublishDate?: string;
  createdAt: string;
  jobLocation?: string;
  isFeatured?: boolean;
  
  // SEO Metadata
  slug?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  focusKeyword?: string;
  socialImageUrl?: string;
}

export interface PdfItem {
  id: string;
  title: string; // e.g., "Mock Test 1 PDF"
  pdfUrl: string;
  fileSize?: string;
  year?: string;
  isPaid?: boolean;
  downloadCount?: number;
}

export interface MockTestCategory {
  id: string;
  title: string; // e.g. "WB Panchayat"
  pdfCount: number;
  badgeText?: string;
  isNew?: boolean;
  pdfs: PdfItem[];
  pdfUrl?: string;
  description?: string;
  slug?: string;
  published?: boolean;
}

export interface PreviousYearPaper {
  id: string;
  title: string; // e.g., "WB Panchayat 2012 Paper PDF"
  examName: string;
  year: string;
  pdfUrl: string;
  fileSize: string;
  isNew?: boolean;
  downloadCount?: number;
  published?: boolean;
}

export interface LatestUpdate {
  id: string;
  title: string; // e.g. "Kolkata Police — 26,000 Vacancy 2026"
  isNew: boolean;
  linkUrl?: string;
  targetJobId?: string;
  active?: boolean;
  displayOrder?: number;
}

export interface JobCategory {
  id: string;
  name: string; // e.g. "কেন্দ্রীয় চাকরি (Central Jobs)"
  iconName: string;
  filterKey: string;
}

export interface AdConfig {
  id: string;
  locationName: string;
  enabled: boolean;
  adCodeText: string;
  slotId?: string;
}

export interface SiteSettings {
  siteTitle: string;
  siteDescription: string;
  seoKeywords: string;
  metaImage: string;
  adsenseEnabled: boolean;
  adsensePublisherId?: string;
  contactEmail: string;
  noticeBarText: string;
  bengaliTagline?: string;
  whatsappGroupUrl?: string;
  telegramChannelUrl?: string;
  facebookPageUrl?: string;
  aboutUsText?: string;
  privacyPolicyText?: string;
  disclaimerText?: string;
  termsText?: string;
}

export interface MarqueeTickerItem {
  id: string;
  lineLabel: string; // e.g. "LINE 1: কেন্দ্রীয় চাকরি"
  title: string;
  linkUrl: string;
  active: boolean;
  colorType: 'blue' | 'green' | 'red' | 'purple';
}

export interface MediaLibraryItem {
  id: string;
  name: string;
  url: string;
  fileType: 'pdf' | 'image' | 'doc';
  fileSize: string;
  uploadDate: string;
}

export interface HomepageSectionConfig {
  id: string;
  sectionTitle: string;
  maxDisplayCount: number;
  categoryFilter: 'central' | 'west-bengal';
  showOnlyNewBadge: boolean;
}
