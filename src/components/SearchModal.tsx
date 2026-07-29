import React, { useState } from 'react';
import { JobPost, MockTestCategory, PreviousYearPaper } from '../types';
import { X, Search, FileText, Building2, Download, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobs: JobPost[];
  mockCategories: MockTestCategory[];
  previousPapers: PreviousYearPaper[];
  onSelectJob: (job: JobPost) => void;
  onSelectMockCategory: (cat: MockTestCategory) => void;
  onSelectPreviousPaper: (paper: PreviousYearPaper) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  jobs,
  mockCategories,
  previousPapers,
  onSelectJob,
  onSelectMockCategory,
  onSelectPreviousPaper
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const trimmedQuery = query.trim().toLowerCase();

  const matchingJobs = trimmedQuery
    ? jobs.filter(
        (j) =>
          j.title.toLowerCase().includes(trimmedQuery) ||
          j.organization.toLowerCase().includes(trimmedQuery) ||
          j.categoryTag.toLowerCase().includes(trimmedQuery) ||
          j.shortInfo.toLowerCase().includes(trimmedQuery)
      )
    : [];

  const matchingMocks = trimmedQuery
    ? mockCategories.filter((m) => m.title.toLowerCase().includes(trimmedQuery))
    : [];

  const matchingPYPs = trimmedQuery
    ? previousPapers.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmedQuery) ||
          p.examName.toLowerCase().includes(trimmedQuery)
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-start justify-center p-2 sm:p-4 pt-12 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden border border-blue-200 flex flex-col">
        {/* Top Input Bar */}
        <div className="p-4 bg-[#083B7A] text-white flex items-center gap-3">
          <Search className="w-5 h-5 text-amber-300 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="চাকরি বা মক টেস্ট সার্চ করুন (e.g. Police, Railway, Panchayat, SSC)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white/10 placeholder-blue-200 text-white font-medium text-sm sm:text-base px-3 py-2 rounded-md focus:outline-hidden focus:bg-white/20"
            id="search-modal-input"
          />
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/20 rounded-full text-white/80 transition"
            id="close-search-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Area */}
        <div className="p-4 max-h-[70vh] overflow-y-auto space-y-4">
          {!trimmedQuery ? (
            <div className="text-center py-8 text-slate-500 text-xs sm:text-sm">
              💡 উদাহরণ: <span className="font-bold text-[#083B7A]">Police</span>, <span className="font-bold text-[#083B7A]">Panchayat</span>, <span className="font-bold text-[#083B7A]">Railway</span>, <span className="font-bold text-[#083B7A]">TET</span> লিখে অনুসন্ধান করুন।
            </div>
          ) : (
            <>
              {/* Jobs Results */}
              {matchingJobs.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#083B7A] uppercase border-b pb-1 flex items-center gap-1.5">
                    <Building2 className="w-4 h-4" />
                    চাকরির বিজ্ঞপ্তি ({matchingJobs.length})
                  </h4>
                  <div className="space-y-1.5">
                    {matchingJobs.map((job) => (
                      <div
                        key={job.id}
                        onClick={() => {
                          onSelectJob(job);
                          onClose();
                        }}
                        className="p-2.5 bg-slate-50 hover:bg-blue-50 rounded-md border border-slate-200 cursor-pointer flex items-center justify-between text-xs font-semibold text-slate-800"
                      >
                        <div>
                          <span className="font-bold text-slate-900 block">{job.title}</span>
                          <span className="text-[11px] text-slate-500">{job.organization} — {job.vacancy}</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#075BB5]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Mock Test Results */}
              {matchingMocks.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#DC2626] uppercase border-b pb-1 flex items-center gap-1.5">
                    <FileText className="w-4 h-4" />
                    মক টেস্ট পেপার ({matchingMocks.length})
                  </h4>
                  <div className="space-y-1.5">
                    {matchingMocks.map((mock) => (
                      <div
                        key={mock.id}
                        onClick={() => {
                          onSelectMockCategory(mock);
                          onClose();
                        }}
                        className="p-2.5 bg-slate-50 hover:bg-red-50 rounded-md border border-slate-200 cursor-pointer flex items-center justify-between text-xs font-semibold text-slate-800"
                      >
                        <div>
                          <span className="font-bold text-slate-900 block">{mock.title}</span>
                          <span className="text-[11px] text-red-600">{mock.pdfCount} টি সম্পূর্ণ মক টেস্ট পিডিএফ</span>
                        </div>
                        <Download className="w-4 h-4 text-red-600" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PYP Results */}
              {matchingPYPs.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#075BB5] uppercase border-b pb-1 flex items-center gap-1.5">
                    <FileText className="w-4 h-4" />
                    Previous Year Papers ({matchingPYPs.length})
                  </h4>
                  <div className="space-y-1.5">
                    {matchingPYPs.map((pyp) => (
                      <div
                        key={pyp.id}
                        onClick={() => {
                          onSelectPreviousPaper(pyp);
                          onClose();
                        }}
                        className="p-2.5 bg-slate-50 hover:bg-blue-50 rounded-md border border-slate-200 cursor-pointer flex items-center justify-between text-xs font-semibold text-slate-800"
                      >
                        <div>
                          <span className="font-bold text-slate-900 block">{pyp.title}</span>
                          <span className="text-[11px] text-slate-500">{pyp.examName} ({pyp.year})</span>
                        </div>
                        <Download className="w-4 h-4 text-[#075BB5]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchingJobs.length === 0 && matchingMocks.length === 0 && matchingPYPs.length === 0 && (
                <div className="text-center py-8 text-slate-500 text-xs sm:text-sm">
                  কোনো তথ্য পাওয়া যায়নি। অনুগ্রহ করে অন্য শব্দ লিখে চেষ্টা করুন।
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
