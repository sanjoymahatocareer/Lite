import { JobPost, MockTestCategory, PreviousYearPaper, LatestUpdate, JobCategory, SiteSettings, AdConfig } from '../types';

export const initialLatestUpdates: LatestUpdate[] = [
  { id: 'lu-2', title: 'Kolkata Police — 26,000 Vacancy', isNew: true, targetJobId: 'job-wb-1' },
  { id: 'lu-3', title: 'Railway NTPC — 2,000 Vacancy', isNew: true, targetJobId: 'job-central-4' },
  { id: 'lu-4', title: 'TET — 1 Lakh Vacancy', isNew: true, targetJobId: 'job-wb-2' }
];

export const initialCategories: JobCategory[] = [
  { id: 'cat-1', name: 'কেন্দ্রীয় চাকরি (Central Jobs)', iconName: 'Building2', filterKey: 'central' },
  { id: 'cat-2', name: 'WB Police Vacancy', iconName: 'Shield', filterKey: 'wb-police' },
  { id: 'cat-3', name: 'SSC Railway Recruitment', iconName: 'Train', filterKey: 'ssc-railway' },
  { id: 'cat-4', name: 'TET নিয়োগ', iconName: 'GraduationCap', filterKey: 'tet' },
  { id: 'cat-5', name: 'রেলওয়ে চাকরি', iconName: 'TrainFront', filterKey: 'railway' },
  { id: 'cat-6', name: 'PSC নতুন চাকরি', iconName: 'Briefcase', filterKey: 'psc' },
  { id: 'cat-7', name: 'অন্যান্য নিয়োগ', iconName: 'Layers', filterKey: 'other' }
];

export const initialJobs: JobPost[] = [
  // Central Government Jobs
  {
    id: 'job-central-2',
    title: 'রেলওয়ে নিয়োগ: ২৫ হাজারের বেশি শূন্যপদ',
    category: 'central',
    categoryTag: 'SSC Railway Recruitment',
    organization: 'Railway Recruitment Board (RRB)',
    vacancy: '25,000+ (২৫,০০০+ শূন্যপদ)',
    shortInfo: 'ভারতীয় রেলে অ্যাসিস্ট্যান্ট লোকো পাইলট (ALP), টেকনিশিয়ান এবং গ্রুপ-ডি পদে বিশাল নিয়োগ প্রক্রিয়া শুরু।',
    isNew: true,
    importantDates: {
      startDate: '01/08/2026',
      lastDate: '30/08/2026',
      examDate: 'December 2026'
    },
    ageLimit: '18 থেকে 30 বছর (ওবিসি ৩ বছর, এসসি/এসটি ৫ বছর ছাড়)',
    qualification: 'মাধ্যমিক পাস + ITI সার্টিফিকেট অথবা ইঞ্জিনিয়ারিং ডিপ্লোমা/ডিগ্রি।',
    applicationFee: 'General/OBC: ₹500/- (CBT ১ দিলে ₹400 ফেরত) | SC/ST/Ex-Servicemen: ₹250/-',
    selectionProcess: 'CBT 1, CBT 2, ট্রেড টেস্ট (প্রযোজ্য ক্ষেত্রে) এবং মেডিক্যাল পরীক্ষা।',
    salary: 'Pay Level-2/3 (₹19,900 - ₹63,200/- প্রতি মাসে + অ্যালাউন্স)',
    notificationPdfUrl: 'https://wbmocktest.in/pdfs/rrb-railway-notification-2026.pdf',
    officialWebsite: 'https://indianrailways.gov.in',
    applyOnlineUrl: 'https://rrbapply.gov.in',
    published: true,
    createdAt: '2026-07-27'
  },
  {
    id: 'job-central-3',
    title: 'SSC নিয়োগ: ৩০ হাজারের বেশি শূন্যপদ',
    category: 'central',
    categoryTag: 'SSC Railway Recruitment',
    organization: 'Staff Selection Commission (SSC CGL / CHSL / MTS)',
    vacancy: '30,000+ (৩০,০০০+ শূন্যপদ)',
    shortInfo: 'কেন্দ্রীয় সরকারের বিভিন্ন মন্ত্রণালয় ও দপ্তরে ক্লার্ক, অ্যাসিস্ট্যান্ট, ও ফিল্ড অফিসার পদে নিয়োগ।',
    isNew: false,
    importantDates: {
      startDate: '15/07/2026',
      lastDate: '20/08/2026',
      examDate: 'October 2026'
    },
    ageLimit: '18 থেকে 27/30 বছর (নিয়মানুযায়ী ছাড়)',
    qualification: 'মাধ্যমিক / উচ্চমাধ্যমিক / স্নাতক (Graduate in any discipline)',
    applicationFee: 'General/OBC: ₹100/- | SC/ST/Women: Exempted',
    selectionProcess: 'Tier-1 CBT, Tier-2 CBT এবং স্কিল টেস্ট/টাইপিং টেস্ট।',
    salary: 'Pay Level-4 থেকে Level-7 (₹25,500 - ₹1,42,400/-)',
    notificationPdfUrl: 'https://wbmocktest.in/pdfs/ssc-cgl-chsl-notification.pdf',
    officialWebsite: 'https://ssc.gov.in',
    applyOnlineUrl: 'https://ssc.gov.in',
    published: true,
    createdAt: '2026-07-20'
  },
  {
    id: 'job-central-4',
    title: 'NTPC নিয়োগ: ১৬ হাজার নিয়োগ',
    category: 'central',
    categoryTag: 'রেলওয়ে চাকরি',
    organization: 'Railway Recruitment Board (NTPC)',
    vacancy: '16,000 (১৬ হাজার শূন্যপদ)',
    shortInfo: 'রেলওয়ে নন-টেকনিক্যাল পপুলার ক্যাটাগরি (NTPC) গ্র্যাজুয়েট ও আন্ডার-গ্র্যাজুয়েট পদের নিয়োগ।',
    isNew: false,
    importantDates: {
      startDate: '05/08/2026',
      lastDate: '05/09/2026',
      examDate: 'January 2027'
    },
    ageLimit: '18 থেকে 33 বছর',
    qualification: 'উচ্চমাধ্যমিক (12th) অথবা যেকোনো বিষয়ে স্নাতক ডিগ্রী।',
    applicationFee: 'General/OBC: ₹500/- | SC/ST/EWS/Female: ₹250/-',
    selectionProcess: '1st Stage CBT, 2nd Stage CBT, Computer Based Aptitude Test (CBAT) / Typing Test.',
    salary: 'Pay Level-2 থেকে Level-6 (₹19,900 - ₹35,400/- মূল বেতন)',
    notificationPdfUrl: 'https://wbmocktest.in/pdfs/rrb-ntpc-official-notice.pdf',
    officialWebsite: 'https://rrbkolkata.gov.in',
    applyOnlineUrl: 'https://rrbkolkata.gov.in',
    published: true,
    createdAt: '2026-07-15'
  },

  // West Bengal Jobs
  {
    id: 'job-wb-1',
    title: 'কলকাতা পুলিশ নিয়োগ: ১ লাখের বেশি শূন্যপদ',
    category: 'west-bengal',
    categoryTag: 'WB Police Vacancy',
    organization: 'West Bengal Police Recruitment Board (WBPRB / KP)',
    vacancy: '1,00,000+ (২৬,০০০ কনস্টেবল ও মেগা ভ্যাকেন্সি)',
    shortInfo: 'কলকাতা পুলিশে সাব-ইন্সপেক্টর, সার্জেন্ট ও কনস্টেবল পদে পশ্চিমবঙ্গের নারী ও পুরুষ প্রার্থীদের মেগা নিয়োগ।',
    isNew: true,
    importantDates: {
      startDate: '08/08/2026',
      lastDate: '10/09/2026',
      examDate: 'October 2026'
    },
    ageLimit: '18 থেকে 30 বছর (পশ্চিমবঙ্গের সংরক্ষিত প্রার্থীরা সরকারি নিয়মে ছাড় পাবেন)',
    qualification: 'মাধ্যমিক পাস (কনস্টেবল) / স্নাতক পাস (সাব-ইন্সপেক্টর)। বাংলা লিখতে ও পড়তে জানতে হবে।',
    applicationFee: 'All Categories (WB): ₹170/- | SC/ST (WB only): ₹20/- (শুধুমাত্র প্রসেসিং ফি)',
    selectionProcess: 'প্রিলিমিনারি লিখিত পরীক্ষা, পিএমটি (PMT), পিইটি (PET), ফাইনাল লিখিত পরীক্ষা ও ইন্টারভিউ।',
    salary: 'Pay Level-6 (₹22,700 - ₹58,500/- প্রতি মাসে + হাউস রেন্ট ও চিকিৎসা ভাতা)',
    notificationPdfUrl: 'https://wbmocktest.in/pdfs/kp-constable-si-notice.pdf',
    officialWebsite: 'https://prb.wb.gov.in',
    applyOnlineUrl: 'https://prb.wb.gov.in/kp-recruitment-2026',
    published: true,
    createdAt: '2026-07-28'
  },
  {
    id: 'job-wb-2',
    title: 'শিক্ষক নিয়োগ: ৪০ হাজারের বেশি শূন্যপদ',
    category: 'west-bengal',
    categoryTag: 'TET নিয়োগ',
    organization: 'WB Central School Service Commission (WBSSC) & WBBPE',
    vacancy: '40,000+ (৪০,০০০+ শূন্যপদ)',
    shortInfo: 'পশ্চিমবঙ্গের প্রাথমিক ও উচ্চ প্রাথমিক বিদ্যালয়ে প্রাইমারি ও আপার প্রাইমারি শিক্ষক নিয়োগের বিজ্ঞপ্তি।',
    isNew: true,
    importantDates: {
      startDate: '12/08/2026',
      lastDate: '15/09/2026',
      examDate: 'December 2026'
    },
    ageLimit: '21 থেকে 40 বছর (সংরক্ষিত শ্রেণির ছাড় প্রযোজ্য)',
    qualification: 'Primary: 50% সহ 12th + D.El.Ed | Upper Primary: Graduation + B.Ed / D.El.Ed + TET Qualified.',
    applicationFee: 'General: ₹500/- | OBC: ₹400/- | SC/ST/PH: ₹250/-',
    selectionProcess: 'TET স্কোর, শিক্ষাগত যোগ্যতার নম্বর, ইন্টারভিউ ও টিচিং অ্যাক্টিভিটি।',
    salary: 'Pay Level-9 (₹28,900 - ₹74,500/- প্রারম্ভিক বেতন)',
    notificationPdfUrl: 'https://wbmocktest.in/pdfs/wb-teacher-recruitment-notice.pdf',
    officialWebsite: 'https://wbbpe.org',
    applyOnlineUrl: 'https://wbbpe.org/apply-tet-2026',
    published: true,
    createdAt: '2026-07-26'
  },
  {
    id: 'job-wb-3',
    title: 'WB Panchayat: নতুন নিয়োগ বিজ্ঞপ্তি',
    category: 'west-bengal',
    categoryTag: 'PSC নতুন চাকরি',
    organization: 'West Bengal Panchayat Recruitment Committee (DLSC)',
    vacancy: '6,652+ (৬,৬৫২টি বিভিন্ন পদ)',
    shortInfo: 'গ্রাম পঞ্চায়েত সচিব, নির্মাণ সহায়ক, কার্যনির্বাহী সহায়ক ও পঞ্চায়েত কর্মী পদে সরাসরি নিয়োগ।',
    isNew: false,
    importantDates: {
      startDate: '20/07/2026',
      lastDate: '25/08/2026',
      examDate: 'November 2026'
    },
    ageLimit: '18 থেকে 40 বছর',
    qualification: 'অষ্টম শ্রেণি পাস (কর্মী) / মাধ্যমিক (সচিব) / হায়ার সেকেন্ডারি / সিভিল ইঞ্জিনিয়ারিং ডিপ্লোমা।',
    applicationFee: 'বিনামূল্যে আবেদন (No Application Fee required)',
    selectionProcess: 'লিখিত এমসিকিউ (MCQ) পরীক্ষা এবং পার্সোনালিটি টেস্ট।',
    salary: 'Pay Level-1 থেকে Level-9 (₹17,000 - ₹36,800/-)',
    notificationPdfUrl: 'https://wbmocktest.in/pdfs/wb-panchayat-recruitment.pdf',
    officialWebsite: 'https://pbpmsc.gov.in',
    applyOnlineUrl: 'https://wbpms.in',
    published: true,
    createdAt: '2026-07-22'
  }
];

export const initialMockTestCategories: MockTestCategory[] = [
  {
    id: 'mt-1',
    title: 'WB Panchayat',
    pdfCount: 30,
    badgeText: '30 PDF',
    isNew: true,
    pdfs: Array.from({ length: 30 }, (_, i) => ({
      id: `mt-1-pdf-${i + 1}`,
      title: `WB Panchayat Mock Test ${i + 1} PDF (Bengali & English)`,
      pdfUrl: `https://wbmocktest.in/pdfs/mock/wb-panchayat-mock-test-${i + 1}.pdf`,
      fileSize: '2.4 MB'
    }))
  },
  {
    id: 'mt-2',
    title: 'Railway NTPC',
    pdfCount: 30,
    badgeText: '30 PDF',
    isNew: true,
    pdfs: Array.from({ length: 30 }, (_, i) => ({
      id: `mt-2-pdf-${i + 1}`,
      title: `Railway NTPC Full Length Mock Test ${i + 1} PDF`,
      pdfUrl: `https://wbmocktest.in/pdfs/mock/railway-ntpc-mock-${i + 1}.pdf`,
      fileSize: '3.1 MB'
    }))
  },
  {
    id: 'mt-3',
    title: 'Kolkata Police',
    pdfCount: 30,
    badgeText: '30 PDF',
    isNew: true,
    pdfs: Array.from({ length: 30 }, (_, i) => ({
      id: `mt-3-pdf-${i + 1}`,
      title: `Kolkata Police Constable Mock Test ${i + 1} PDF`,
      pdfUrl: `https://wbmocktest.in/pdfs/mock/kolkata-police-mock-${i + 1}.pdf`,
      fileSize: '2.8 MB'
    }))
  },
  {
    id: 'mt-4',
    title: 'Delhi Police',
    pdfCount: 30,
    badgeText: '30 PDF',
    isNew: true,
    pdfs: Array.from({ length: 30 }, (_, i) => ({
      id: `mt-4-pdf-${i + 1}`,
      title: `Delhi Police Constable Practice Set ${i + 1} PDF`,
      pdfUrl: `https://wbmocktest.in/pdfs/mock/delhi-police-mock-${i + 1}.pdf`,
      fileSize: '2.6 MB'
    }))
  },
  {
    id: 'mt-5',
    title: 'NTPC',
    pdfCount: 50,
    badgeText: '50 PDF',
    isNew: false,
    pdfs: Array.from({ length: 50 }, (_, i) => ({
      id: `mt-5-pdf-${i + 1}`,
      title: `RRB NTPC CBT-1 & CBT-2 Practice Paper ${i + 1} PDF`,
      pdfUrl: `https://wbmocktest.in/pdfs/mock/ntpc-special-mock-${i + 1}.pdf`,
      fileSize: '3.5 MB'
    }))
  }
];

export const initialPreviousYearPapers: PreviousYearPaper[] = [
  {
    id: 'pyp-1',
    title: 'WB Panchayat 2012 Paper PDF',
    examName: 'WB Panchayat Nirman Sahayak & Executive Asst 2012',
    year: '2012',
    pdfUrl: 'https://wbmocktest.in/pdfs/previous/wb-panchayat-2012-paper.pdf',
    fileSize: '4.2 MB',
    isNew: true
  },
  {
    id: 'pyp-2',
    title: 'Railway 2013 Paper',
    examName: 'RRB Group D & ALP 2013 Solved Question Paper',
    year: '2013',
    pdfUrl: 'https://wbmocktest.in/pdfs/previous/railway-2013-question-paper.pdf',
    fileSize: '5.1 MB',
    isNew: false
  },
  {
    id: 'pyp-3',
    title: 'Kolkata 2014 Paper',
    examName: 'Kolkata Police Constable 2014 Preliminary Exam Paper',
    year: '2014',
    pdfUrl: 'https://wbmocktest.in/pdfs/previous/kolkata-police-2014-paper.pdf',
    fileSize: '3.8 MB',
    isNew: false
  },
  {
    id: 'pyp-4',
    title: 'Delhi Police 2020 Paper',
    examName: 'Delhi Police Constable 2020 All Shifts Solved Paper',
    year: '2020',
    pdfUrl: 'https://wbmocktest.in/pdfs/previous/delhi-police-2020-paper.pdf',
    fileSize: '6.4 MB',
    isNew: true
  },
  {
    id: 'pyp-5',
    title: 'NTPC Railway 2023 Paper',
    examName: 'RRB NTPC 2023 CBT-1 Original Shift Paper with Answers',
    year: '2023',
    pdfUrl: 'https://wbmocktest.in/pdfs/previous/ntpc-railway-2023-paper.pdf',
    fileSize: '7.2 MB',
    isNew: true
  }
];

export const initialAdConfigs: AdConfig[] = [
  { id: 'ad-1', locationName: 'Below Latest Updates', enabled: true, adCodeText: '<ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-123456789" data-ad-slot="1001" data-ad-format="auto"></ins>' },
  { id: 'ad-2', locationName: 'Between Central & WB Jobs', enabled: true, adCodeText: '<ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-123456789" data-ad-slot="1002" data-ad-format="auto"></ins>' },
  { id: 'ad-3', locationName: 'Before PDF Download Section', enabled: true, adCodeText: '<ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-123456789" data-ad-slot="1003" data-ad-format="auto"></ins>' },
  { id: 'ad-4', locationName: 'Near Footer', enabled: true, adCodeText: '<ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-123456789" data-ad-slot="1004" data-ad-format="auto"></ins>' }
];

export const initialSettings: SiteSettings = {
  siteTitle: 'WBMOCKTEST.IN — West Bengal & Central Govt Job Notifications, Mock Test & Previous Year PDFs',
  siteDescription: 'WBMOCKTEST.IN is West Bengal\'s #1 portal for Central & Paschim Banga Govt Job Updates, WB Police, Railway NTPC, TET recruitment, Mock Tests and Free Exam Question Paper PDFs in Bengali.',
  seoKeywords: 'WBMOCKTEST, WB Job Portal, WB Police Vacancy, Kolkata Police, WB Panchayat PDF, Railway NTPC Mock Test, SSC Central Govt Jobs Bengali, Paschim Banga Job',
  metaImage: 'https://wbmocktest.in/og-image.png',
  adsenseEnabled: true,
  contactEmail: 'contact@wbmocktest.in',
  noticeBarText: 'স্বাগতম! WBMOCKTEST.IN — পশ্চিমবঙ্গ ও কেন্দ্রীয় সরকারের সমস্ত চাকরির বিজ্ঞপ্তি এবং ফ্রি মক টেস্ট পিডিএফ পেয়ে যান।'
};
