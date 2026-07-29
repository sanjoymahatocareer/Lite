import React from 'react';
import { JobCategory } from '../types';
import {
  Building2,
  ShieldAlert,
  Train,
  GraduationCap,
  TrainFront,
  Briefcase,
  Layers,
  BadgeAlert,
  Sparkles,
  Flame,
  FileText,
  Bookmark,
  LucideIcon
} from 'lucide-react';

interface CategoryQuickLinksProps {
  categories?: JobCategory[];
  onSelectCategory: (category: JobCategory) => void;
  activeFilterKey: string;
}

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Shield: ShieldAlert,
  ShieldAlert,
  Train,
  GraduationCap,
  TrainFront,
  Briefcase,
  Layers,
  BadgeAlert
};

// 4-Line Marquee Ticker Items
const marqueeLine1 = [
  { text: 'দিল্লি পুলিশ নিয়োগ ২০২৪ — ১ লাখ শূন্যপদ খোলা হয়েছে!', tag: 'NEW', key: 'central' },
  { text: 'রেলওয়ে টেকনিশিয়ান ও অ্যাসিস্ট্যান্ট — ২৫,০০০+ শূন্যপদ অনলাইনে আবেদন করুন', tag: 'HOT', key: 'central' },
  { text: 'SSC CGL & CHSL ২০২৪ অফিশিয়াল আপডেট প্রকাশিত!', tag: 'ALERT', key: 'central' },
  { text: 'কেন্দ্রীয় সরকারের সকল পরীক্ষা মক টেস্ট পিডিএফ উপলব্ধ', tag: 'PDF', key: 'central' }
];

const marqueeLine2 = [
  { text: 'কলকাতা পুলিশ কনস্টেবল ও SI নিয়োগ — ২৬,০০০ শূন্যপদ আবেদনের তারিখ ঘোষণা!', tag: 'NEW', key: 'wb-police' },
  { text: 'পশ্চিমবঙ্গ প্রাথমিক শিক্ষক নিয়োগ (TET) — ৪০,০০০+ পদ!', tag: 'HOT', key: 'tet' },
  { text: 'ডব্লিউবি গ্রাম পঞ্চায়েত সচিব ও অ্যাসিস্ট্যান্ট নিয়োগ ২০২৪!', tag: 'NEW', key: 'west-bengal' },
  { text: 'WBPSC Miscellaneous & Food SI পরীক্ষার এডমিট কার্ড প্রকাশিত', tag: 'UPDATE', key: 'psc' }
];

const marqueeLine3 = [
  { text: 'WB Panchayat 30 Full Practice Mock Test PDF Download Free', tag: 'FREE PDF', key: 'pdf-all' },
  { text: 'Railway NTPC & Group D 30 Practice Set PDF Bangla', tag: 'FREE PDF', key: 'pdf-all' },
  { text: 'Kolkata Police Constable 30 Special Practice Set PDF', tag: 'FREE PDF', key: 'pdf-all' },
  { text: 'Delhi Police Head Constable Mock Test Papers 2024', tag: 'FREE PDF', key: 'pdf-all' }
];

const marqueeLine4 = [
  { text: 'WB Panchayat Secretary 2012 Solved Previous Year Paper PDF', tag: '2012', key: 'pyp' },
  { text: 'Railway RRB NTPC 2013 Original Question Paper Bangla', tag: '2013', key: 'pyp' },
  { text: 'Kolkata Police Constable 2014 Previous Year Solved Set', tag: '2014', key: 'pyp' },
  { text: 'WBPSC Clerkship Previous 10 Years Question Bank PDF', tag: '10 YRS', key: 'pyp' }
];

export const CategoryQuickLinks: React.FC<CategoryQuickLinksProps> = ({
  onSelectCategory,
  activeFilterKey
}) => {
  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 my-3">
      {/* 4-LINE MARQUEE CODE TICKER BLOCK */}
      <div className="bg-white border border-blue-200 rounded-md p-2.5 sm:p-3 shadow-2xs overflow-hidden">
        <div className="flex items-center justify-between border-b border-gray-200 pb-1.5 mb-2">
          <div className="flex items-center gap-2">
            <span className="bg-[#DC2626] text-white text-[10px] font-black px-2 py-0.5 rounded-xs uppercase tracking-wider flex items-center gap-1 animate-pulse">
              <Flame className="w-3 h-3" /> 4-Line Live Marquee Ticker
            </span>
            <span className="text-xs font-bold text-[#083B7A] hidden md:inline-block">
              সর্বশেষ লাইভ আপডেট ও দ্রুত বিজ্ঞপ্তি টিমের মার্কি সারণী
            </span>
          </div>
          <span className="text-[10px] text-slate-500 font-semibold italic">
            মাউস রাখুন পজ করার জন্য (Pause on hover)
          </span>
        </div>

        {/* 4 Lines Marquee Container */}
        <div className="space-y-1.5 text-xs font-semibold">
          {/* Line 1: Central Jobs (Navy Blue) */}
          <div className="bg-blue-50/90 border border-blue-200 rounded-xs py-1.5 px-2 flex items-center overflow-hidden">
            <span className="bg-[#083B7A] text-white text-[10px] font-black px-2 py-0.5 rounded-xs shrink-0 mr-2 uppercase tracking-wide flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-300" /> Line 1: কেন্দ্রীয় চাকরি
            </span>
            <div className="overflow-hidden whitespace-nowrap flex-1 relative">
              <div className="animate-marquee hover:pause flex items-center gap-6">
                {[...marqueeLine1, ...marqueeLine1].map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-2 text-blue-900 hover:text-[#075BB5] cursor-pointer">
                    <span className="bg-[#DC2626] text-white text-[9px] font-black px-1.5 py-0.2 rounded-xs">
                      {item.tag}
                    </span>
                    <span>{item.text}</span>
                    <span className="text-blue-300 font-normal">|</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Line 2: Paschim Banga Jobs (Green) */}
          <div className="bg-emerald-50/90 border border-emerald-200 rounded-xs py-1.5 px-2 flex items-center overflow-hidden">
            <span className="bg-[#07883D] text-white text-[10px] font-black px-2 py-0.5 rounded-xs shrink-0 mr-2 uppercase tracking-wide flex items-center gap-1">
              <Flame className="w-3 h-3 text-emerald-200" /> Line 2: পশ্চিমবঙ্গ চাকরি
            </span>
            <div className="overflow-hidden whitespace-nowrap flex-1 relative">
              <div className="animate-marquee-fast hover:pause flex items-center gap-6">
                {[...marqueeLine2, ...marqueeLine2].map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-2 text-emerald-950 hover:text-[#07883D] cursor-pointer">
                    <span className="bg-[#07883D] text-white text-[9px] font-black px-1.5 py-0.2 rounded-xs">
                      {item.tag}
                    </span>
                    <span>{item.text}</span>
                    <span className="text-emerald-300 font-normal">|</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Line 3: Mock Test PDF Downloads (Red/Pink Accent) */}
          <div className="bg-rose-50/90 border border-rose-200 rounded-xs py-1.5 px-2 flex items-center overflow-hidden">
            <span className="bg-[#DC2626] text-white text-[10px] font-black px-2 py-0.5 rounded-xs shrink-0 mr-2 uppercase tracking-wide flex items-center gap-1">
              <FileText className="w-3 h-3" /> Line 3: মক টেস্ট PDF
            </span>
            <div className="overflow-hidden whitespace-nowrap flex-1 relative">
              <div className="animate-marquee hover:pause flex items-center gap-6">
                {[...marqueeLine3, ...marqueeLine3].map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-2 text-rose-950 hover:text-[#DC2626] cursor-pointer">
                    <span className="bg-rose-600 text-white text-[9px] font-black px-1.5 py-0.2 rounded-xs">
                      {item.tag}
                    </span>
                    <span>{item.text}</span>
                    <span className="text-rose-300 font-normal">|</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Line 4: Previous Year Papers (Royal Blue) */}
          <div className="bg-indigo-50/90 border border-indigo-200 rounded-xs py-1.5 px-2 flex items-center overflow-hidden">
            <span className="bg-[#075BB5] text-white text-[10px] font-black px-2 py-0.5 rounded-xs shrink-0 mr-2 uppercase tracking-wide flex items-center gap-1">
              <Bookmark className="w-3 h-3" /> Line 4: Previous Year
            </span>
            <div className="overflow-hidden whitespace-nowrap flex-1 relative">
              <div className="animate-marquee-fast hover:pause flex items-center gap-6">
                {[...marqueeLine4, ...marqueeLine4].map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-2 text-indigo-950 hover:text-[#075BB5] cursor-pointer">
                    <span className="bg-[#075BB5] text-white text-[9px] font-black px-1.5 py-0.2 rounded-xs">
                      {item.tag}
                    </span>
                    <span>{item.text}</span>
                    <span className="text-indigo-300 font-normal">|</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

