import React, { useState } from 'react';
import { JobPost } from '../types';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

interface CentralJobsSectionProps {
  jobs: JobPost[];
  onSelectJob: (job: JobPost) => void;
}

export const CentralJobsSection: React.FC<CentralJobsSectionProps> = ({ jobs, onSelectJob }) => {
  const centralJobs = jobs.filter((j) => j.category === 'central' && j.published);
  const [showAll, setShowAll] = useState(false);

  const displayedJobs = showAll ? centralJobs : centralJobs.slice(0, 7);

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 my-6" id="section-central-jobs">
      <div className="rounded-lg overflow-hidden shadow-md border border-red-500/30">
        {/* Bright Red Header Bar */}
        <div className="bg-[#EF4444] text-white py-3 px-4 text-center border-b border-red-600 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight drop-shadow-xs">
            কেন্দ্রীয় চাকরি
          </h2>
        </div>

        {/* Dark Slate Greenish List Container */}
        <div className="bg-[#3A574A] text-white p-3 sm:p-5 space-y-1 divide-y divide-white/10">
          {displayedJobs.map((job) => (
            <div
              key={job.id}
              onClick={() => onSelectJob(job)}
              className="py-2.5 px-2 hover:bg-white/10 rounded-sm transition cursor-pointer group flex items-start gap-2.5"
              id={`central-job-item-${job.id}`}
            >
              <span className="text-base sm:text-lg shrink-0 mt-0.5 leading-none">🚨</span>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-amber-300 transition leading-snug underline-offset-2 group-hover:underline">
                  {job.title} {job.vacancy && `— ${job.vacancy} পদ`} {job.importantDates?.lastDate && `(শেষ তারিখ: ${job.importantDates.lastDate})`}
                </h3>
                {job.shortInfo && (
                  <p className="text-xs text-slate-200 line-clamp-1 mt-0.5 opacity-90">
                    {job.shortInfo}
                  </p>
                )}
              </div>
            </div>
          ))}

          {displayedJobs.length === 0 && (
            <div className="py-6 text-center text-slate-300 text-sm italic">
              কোনো কেন্দ্রীয় চাকরি তথ্য পাওয়া যায়নি।
            </div>
          )}
        </div>

        {/* Bright Red Footer Bar ("আরো দেখো") */}
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full bg-[#EF4444] hover:bg-red-600 text-white font-black py-3 px-4 text-center text-base sm:text-lg flex items-center justify-center gap-2 transition uppercase tracking-wider border-t border-red-600 shadow-inner"
          id="central-jobs-see-more-btn"
        >
          <span>{showAll ? "কম দেখুন" : "আরো দেখো"}</span>
          {showAll ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
      </div>
    </section>
  );
};
