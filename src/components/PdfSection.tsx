import React from 'react';
import { MockTestCategory, PreviousYearPaper } from '../types';
import { FileText, Download, CheckCircle, ExternalLink, Sparkles } from 'lucide-react';

interface PdfSectionProps {
  mockTestCategories: MockTestCategory[];
  previousYearPapers: PreviousYearPaper[];
  onSelectMockTestCategory: (cat: MockTestCategory) => void;
  onSelectPreviousPaper: (paper: PreviousYearPaper) => void;
}

export const PdfSection: React.FC<PdfSectionProps> = ({
  mockTestCategories,
  previousYearPapers,
  onSelectMockTestCategory,
  onSelectPreviousPaper
}) => {
  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 my-8" id="section-pdf-download">
      <div className="text-center mb-4">
        <h2 className="text-xl sm:text-2xl font-black text-[#083B7A] flex items-center justify-center gap-2">
          <FileText className="w-6 h-6 text-[#DC2626]" />
          <span>পরীক্ষার ফ্রি মক টেস্ট ও প্রশ্নপত্র পিডিএফ ডাউনলোড</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
          সব ধরনের চাকরির পরীক্ষার মক টেস্ট সেট এবং বিগত বছরের প্রশ্নপত্র ফ্রি পিডিএফ সংগ্রহ করুন
        </p>
      </div>

      {/* Two Side-by-Side Tables on Desktop / Vertical Stack on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT TABLE: Mock Test Paper */}
        <div className="bg-white border border-blue-300 rounded-lg overflow-hidden shadow-xs">
          <div className="bg-[#083B7A] text-white px-4 py-3 flex items-center justify-between border-b-2 border-red-500">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-red-400" />
              <h3 className="text-base font-bold">Mock Test Paper (মক টেস্ট পেপার)</h3>
            </div>
            <span className="text-xs bg-red-600 text-white font-bold px-2.5 py-0.5 rounded-full">
              FREE PDF
            </span>
          </div>

          <div className="divide-y divide-blue-100">
            {mockTestCategories.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectMockTestCategory(item)}
                className="p-3.5 hover:bg-blue-50/70 transition cursor-pointer flex items-center justify-between gap-3 group"
                id={`mock-row-${item.id}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-red-100 text-[#DC2626] flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900 group-hover:text-[#075BB5] transition truncate">
                        {item.title}
                      </span>
                      {item.isNew && (
                        <span className="bg-[#DC2626] text-white text-[9px] font-black px-1.5 py-0.2 rounded-xs uppercase tracking-wider">
                          NEW
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-blue-800 font-semibold block">
                      {item.pdfCount} টি সম্পূর্ণ মক টেস্ট পিডিএফ
                    </span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectMockTestCategory(item);
                  }}
                  className="bg-[#DC2626] hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-md transition flex items-center gap-1.5 shrink-0 shadow-2xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{item.badgeText || '30 PDF'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT TABLE: Previous Year Paper Download */}
        <div className="bg-white border border-blue-300 rounded-lg overflow-hidden shadow-xs">
          <div className="bg-[#075BB5] text-white px-4 py-3 flex items-center justify-between border-b-2 border-amber-400">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <h3 className="text-base font-bold">Previous Year Paper Download</h3>
            </div>
            <span className="text-xs bg-amber-400 text-slate-950 font-bold px-2.5 py-0.5 rounded-full">
              SOLVED PDF
            </span>
          </div>

          <div className="divide-y divide-blue-100">
            {previousYearPapers.map((paper) => (
              <div
                key={paper.id}
                onClick={() => onSelectPreviousPaper(paper)}
                className="p-3.5 hover:bg-blue-50/70 transition cursor-pointer flex items-center justify-between gap-3 group"
                id={`pyp-row-${paper.id}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-blue-100 text-[#075BB5] flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                    <FileText className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900 group-hover:text-[#075BB5] transition truncate">
                        {paper.title}
                      </span>
                      {paper.isNew && (
                        <span className="bg-[#DC2626] text-white text-[9px] font-black px-1.5 py-0.2 rounded-xs uppercase tracking-wider">
                          NEW
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-600 block truncate">
                      {paper.examName} ({paper.year})
                    </span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPreviousPaper(paper);
                  }}
                  className="bg-[#075BB5] hover:bg-[#083B7A] text-white text-xs font-bold px-3 py-1.5 rounded-md transition flex items-center gap-1.5 shrink-0 shadow-2xs"
                >
                  <Download className="w-3.5 h-3.5 text-amber-300" />
                  <span>Download</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
