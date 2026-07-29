import React from 'react';

interface AdBannerProps {
  locationLabel: string;
  enabled?: boolean;
}

export const AdBanner: React.FC<AdBannerProps> = ({ locationLabel, enabled = true }) => {
  if (!enabled) return null;

  return (
    <div className="max-w-7xl mx-auto my-3 px-2 sm:px-4">
      <div className="bg-slate-50 border border-dashed border-slate-300 rounded-md p-3 text-center min-h-[90px] flex flex-col items-center justify-center relative overflow-hidden group">
        <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">
          বিজ্ঞাপন (ADVERTISEMENT) — {locationLabel}
        </span>
        
        {/* Google AdSense Responsive Frame Simulation */}
        <div className="w-full max-w-[728px] h-[75px] bg-white border border-slate-200 rounded-xs flex items-center justify-between px-4 text-xs text-slate-500 shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-semibold text-slate-700">Google AdSense Responsive Unit</span>
          </div>
          <span className="hidden sm:inline text-[11px] text-slate-400 font-mono">Ads by Google (300x250 / 728x90)</span>
        </div>
      </div>
    </div>
  );
};
