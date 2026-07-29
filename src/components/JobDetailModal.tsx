import React from 'react';
import { JobPost } from '../types';
import { X, Calendar, Award, CheckCircle, FileText, Globe, ExternalLink, ShieldCheck, DollarSign, UserCheck, AlertCircle, Share2 } from 'lucide-react';

interface JobDetailModalProps {
  job: JobPost | null;
  onClose: () => void;
}

export const JobDetailModal: React.FC<JobDetailModalProps> = ({ job, onClose }) => {
  if (!job) return null;

  const shareJob = () => {
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `${job.title} — ${job.shortInfo}`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Job details link copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full my-auto overflow-hidden border border-blue-200 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#083B7A] text-white p-4 sm:p-5 flex items-start justify-between relative border-b-4 border-amber-400 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-0.5 rounded-xs uppercase tracking-wider">
                {job.category === 'central' ? 'কেন্দ্রীয় সরকার' : 'পশ্চিমবঙ্গ সরকার'}
              </span>
              {job.isNew && (
                <span className="bg-[#DC2626] text-white text-xs font-black px-2 py-0.5 rounded-xs tracking-wider animate-pulse">
                  NEW NOTIFICATION
                </span>
              )}
            </div>
            <h2 className="text-lg sm:text-2xl font-black leading-snug">
              {job.title}
            </h2>
            <p className="text-xs sm:text-sm text-blue-200 mt-1 font-medium">
              নিয়োগ সংস্থা: <span className="text-white font-bold">{job.organization}</span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={shareJob}
              className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition"
              title="Share"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition"
              title="Close"
              id="close-job-modal-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 text-slate-800 text-sm">
          {/* Quick Overview Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-blue-50/70 p-3.5 rounded-lg border border-blue-200">
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase block">মোট শূন্যপদ (Vacancy)</span>
              <span className="text-sm sm:text-base font-black text-[#083B7A]">{job.vacancy}</span>
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase block">আবেদনের শেষ তারিখ</span>
              <span className="text-sm font-bold text-red-600">{job.importantDates.lastDate}</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase block">বেতনক্রম (Salary)</span>
              <span className="text-xs sm:text-sm font-bold text-emerald-700">{job.salary}</span>
            </div>
          </div>

          {/* Short Information */}
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-[#083B7A] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-1">
              <AlertCircle className="w-4 h-4 text-[#075BB5]" />
              সংক্ষিপ্ত বিবরণী (Short Details)
            </h3>
            <p className="text-sm leading-relaxed text-slate-700 font-medium bg-slate-50 p-3 rounded-md border border-slate-200">
              {job.shortInfo}
            </p>
          </div>

          {/* Detailed Recruitment Parameters Table */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#083B7A] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-1">
              <ShieldCheck className="w-4 h-4 text-[#075BB5]" />
              নিয়োগ বিবরণী ও শর্তাবলী (Eligibility & Parameters)
            </h3>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
              <div className="p-3 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-bold text-slate-700 w-44 shrink-0 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-blue-600" />
                  শিক্ষাগত যোগ্যতা:
                </span>
                <span className="text-slate-800 font-medium">{job.qualification}</span>
              </div>

              <div className="p-3 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-bold text-slate-700 w-44 shrink-0 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  বয়সসীমা (Age Limit):
                </span>
                <span className="text-slate-800 font-medium">{job.ageLimit}</span>
              </div>

              <div className="p-3 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-bold text-slate-700 w-44 shrink-0 flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-amber-600" />
                  আবেদন ফি (App Fee):
                </span>
                <span className="text-slate-800 font-medium">{job.applicationFee}</span>
              </div>

              <div className="p-3 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-bold text-slate-700 w-44 shrink-0 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-indigo-600" />
                  নিয়োগ পদ্ধতি:
                </span>
                <span className="text-slate-800 font-medium">{job.selectionProcess}</span>
              </div>

              <div className="p-3 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-bold text-slate-700 w-44 shrink-0 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-rose-600" />
                  গুরুত্বপূর্ণ তারিখসমূহ:
                </span>
                <span className="text-slate-800 text-xs sm:text-sm font-semibold">
                  শুরু: {job.importantDates.startDate} | শেষ: {job.importantDates.lastDate} | পরীক্ষা: {job.importantDates.examDate}
                </span>
              </div>
            </div>
          </div>

          {/* Official Important Links Box */}
          <div className="bg-amber-50/80 border border-amber-300 p-4 rounded-lg space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <FileText className="w-4 h-4 text-red-600" />
              গুরুত্বপূর্ণ লিঙ্কসমূহ (Official Links)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {job.notificationPdfUrl && (
                <a
                  href={job.notificationPdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 px-3 rounded-md transition text-xs flex items-center justify-center gap-1.5 shadow-2xs"
                >
                  <FileText className="w-4 h-4" />
                  <span>অফিসিয়াল নোটিশ PDF</span>
                </a>
              )}

              {job.officialWebsite && (
                <a
                  href={job.officialWebsite}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-slate-700 hover:bg-slate-800 text-white font-bold py-2.5 px-3 rounded-md transition text-xs flex items-center justify-center gap-1.5 shadow-2xs"
                >
                  <Globe className="w-4 h-4" />
                  <span>অফিসিয়াল ওয়েবসাইট</span>
                </a>
              )}

              {job.applyOnlineUrl && (
                <a
                  href={job.applyOnlineUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#07883D] hover:bg-emerald-800 text-white font-bold py-2.5 px-3 rounded-md transition text-xs flex items-center justify-center gap-1.5 shadow-2xs animate-pulse"
                >
                  <span>অনলাইনে আবেদন করুন</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-100 px-4 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600 shrink-0">
          <span>প্রকাশের তারিখ: {job.createdAt}</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-md transition"
          >
            বন্ধ করুন (Close)
          </button>
        </div>
      </div>
    </div>
  );
};
