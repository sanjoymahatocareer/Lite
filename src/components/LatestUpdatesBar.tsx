import React from 'react';
import { LatestUpdate } from '../types';
import { Flame } from 'lucide-react';

interface LatestUpdatesBarProps {
  updates: LatestUpdate[];
  onSelectUpdate: (update: LatestUpdate) => void;
}

export const LatestUpdatesBar: React.FC<LatestUpdatesBarProps> = ({ updates, onSelectUpdate }) => {
  return (
    <div className="bg-amber-50/80 border-y border-amber-200/80 py-2.5 px-3 shadow-2xs">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        {/* Label Badge */}
        <div className="flex items-center gap-1.5 bg-[#DC2626] text-white text-xs font-black px-3 py-1 rounded-sm uppercase tracking-wider shrink-0 w-max shadow-2xs">
          <Flame className="w-3.5 h-3.5 text-amber-300 animate-bounce" />
          <span>LATEST UPDATES</span>
        </div>

        {/* Ticker Items Container */}
        <div className="flex-1 overflow-x-auto no-scrollbar scroll-smooth flex items-center gap-2 py-0.5">
          {updates.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectUpdate(item)}
              className="inline-flex items-center gap-2 bg-white hover:bg-amber-100/60 border border-amber-300/80 hover:border-amber-400 text-gray-900 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full transition shrink-0 shadow-2xs group text-left"
            >
              <span className="text-gray-900 group-hover:text-[#083B7A] transition font-sans">
                {item.title}
              </span>
              {item.isNew && (
                <span className="bg-[#DC2626] text-white text-[10px] font-black px-1.5 py-0.5 rounded-xs tracking-wider animate-pulse uppercase">
                  NEW
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
