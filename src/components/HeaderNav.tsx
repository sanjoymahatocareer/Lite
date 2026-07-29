import React, { useState } from 'react';
import { Search, Menu, X, Shield, Lock, FileText, Globe, Home } from 'lucide-react';

interface HeaderNavProps {
  onSearchOpen: () => void;
  onAdminOpen: () => void;
  onCategoryClick: (filterKey: string) => void;
  onPdfSectionClick: () => void;
  onPreviousPaperClick: () => void;
  activeFilter: string;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  onSearchOpen,
  onAdminOpen,
  onCategoryClick,
  onPdfSectionClick,
  onPreviousPaperClick,
  activeFilter
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (action: () => void) => {
    action();
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-xs">
      {/* Top Banner Notice */}
      <div className="bg-[#083B7A] text-white text-xs font-medium py-1 px-3 text-center overflow-hidden whitespace-nowrap">
        <span className="inline-block animate-pulse">
          📢 স্বাগতম WBMOCKTEST.IN — পশ্চিমবঙ্গ ও কেন্দ্রীয় সরকারের সমস্ত চাকরি ও ফ্রি মক টেস্ট পিডিএফ
        </span>
      </div>

      {/* Main Centered Logo */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition focus:outline-hidden"
          aria-label="Toggle Navigation Menu"
          id="mobile-menu-toggle-btn"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#083B7A]" /> : <Menu className="w-6 h-6 text-[#083B7A]" />}
        </button>

        <div className="flex-1 text-center">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onCategoryClick('all');
            }}
            className="inline-block group"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#083B7A] uppercase font-sans">
              WBMOCKTEST<span className="text-[#075BB5]">.IN</span>
            </h1>
            <p className="text-[11px] sm:text-xs text-gray-600 font-semibold tracking-wide mt-0.5">
              পশ্চিমবঙ্গ ও কেন্দ্রীয় সরকারি চাকরির তথ্য ও ফ্রি মক টেস্ট পিডিএফ
            </p>
          </a>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onSearchOpen}
            className="p-2 rounded-full bg-blue-50 text-[#083B7A] hover:bg-blue-100 transition flex items-center gap-1.5 text-xs font-bold"
            title="Search Jobs & PDFs"
            id="header-search-btn"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">খুঁজুন</span>
          </button>

          <button
            onClick={onAdminOpen}
            className="p-2 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition text-xs font-bold flex items-center gap-1"
            title="Admin Login"
            id="header-admin-btn"
          >
            <Lock className="w-4 h-4 text-[#083B7A]" />
            <span className="hidden md:inline">এডমিন</span>
          </button>
        </div>
      </div>

      {/* Main Desktop Navigation Bar */}
      <nav className="bg-[#083B7A] text-white hidden md:block border-t border-blue-900 shadow-md">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-1 sm:gap-4 font-bold text-sm sm:text-base">
          <button
            onClick={() => onCategoryClick('all')}
            className={`px-4 py-2.5 transition flex items-center gap-2 border-b-2 ${
              activeFilter === 'all' ? 'border-amber-400 text-amber-300 bg-blue-900/60' : 'border-transparent hover:bg-blue-800/80 hover:text-blue-100'
            }`}
          >
            <Home className="w-4 h-4" />
            হোম
          </button>

          <button
            onClick={() => onCategoryClick('central')}
            className={`px-5 py-2.5 transition flex items-center gap-2 border-b-2 ${
              activeFilter === 'central' ? 'border-amber-400 text-amber-300 bg-blue-900/60' : 'border-transparent hover:bg-blue-800/80 hover:text-blue-100'
            }`}
            id="nav-central-jobs-btn"
          >
            ১. কেন্দ্রীয় চাকরি
          </button>

          <button
            onClick={() => onCategoryClick('west-bengal')}
            className={`px-5 py-2.5 transition flex items-center gap-2 border-b-2 ${
              activeFilter === 'west-bengal' ? 'border-amber-400 text-amber-300 bg-blue-900/60' : 'border-transparent hover:bg-blue-800/80 hover:text-blue-100'
            }`}
            id="nav-wb-jobs-btn"
          >
            ২. পশ্চিমবঙ্গ চাকরি
          </button>

          <button
            onClick={() => handleNavClick(onPdfSectionClick)}
            className={`px-5 py-2.5 transition flex items-center gap-2 border-b-2 ${
              activeFilter === 'pdf-all' ? 'border-amber-400 text-amber-300 bg-blue-900/60' : 'border-transparent hover:bg-blue-800/80 hover:text-blue-100'
            }`}
            id="nav-all-pdf-btn"
          >
            <FileText className="w-4 h-4 text-red-400" />
            ৩. All পরীক্ষা PDF
          </button>

          <button
            onClick={() => handleNavClick(onPreviousPaperClick)}
            className={`px-5 py-2.5 transition flex items-center gap-2 border-b-2 ${
              activeFilter === 'pyp' ? 'border-amber-400 text-amber-300 bg-blue-900/60' : 'border-transparent hover:bg-blue-800/80 hover:text-blue-100'
            }`}
            id="nav-pyp-btn"
          >
            <Globe className="w-4 h-4 text-emerald-300" />
            ৪. Previous Year Paper
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#083B7A] text-white border-t border-blue-800 shadow-xl py-2 px-4 space-y-1 animate-in slide-in-from-top duration-200">
          <button
            onClick={() => handleNavClick(() => onCategoryClick('all'))}
            className="w-full text-left py-2.5 px-3 rounded-md hover:bg-blue-800 font-medium flex items-center gap-3"
          >
            <Home className="w-4 h-4 text-amber-300" />
            হোম পেজ
          </button>
          <button
            onClick={() => handleNavClick(() => onCategoryClick('central'))}
            className="w-full text-left py-2.5 px-3 rounded-md hover:bg-blue-800 font-medium flex items-center gap-3 text-amber-200"
          >
            <Shield className="w-4 h-4 text-amber-300" />
            ১. কেন্দ্রীয় চাকরি (Central Jobs)
          </button>
          <button
            onClick={() => handleNavClick(() => onCategoryClick('west-bengal'))}
            className="w-full text-left py-2.5 px-3 rounded-md hover:bg-blue-800 font-medium flex items-center gap-3 text-emerald-200"
          >
            <Shield className="w-4 h-4 text-emerald-400" />
            ২. পশ্চিমবঙ্গ চাকরি (Paschim Banga)
          </button>
          <button
            onClick={() => handleNavClick(onPdfSectionClick)}
            className="w-full text-left py-2.5 px-3 rounded-md hover:bg-blue-800 font-medium flex items-center gap-3 text-red-200"
          >
            <FileText className="w-4 h-4 text-red-400" />
            ৩. All পরীক্ষা PDF (Mock Tests)
          </button>
          <button
            onClick={() => handleNavClick(onPreviousPaperClick)}
            className="w-full text-left py-2.5 px-3 rounded-md hover:bg-blue-800 font-medium flex items-center gap-3 text-blue-200"
          >
            <Globe className="w-4 h-4 text-blue-300" />
            ৪. Previous Year Paper Download
          </button>
          <div className="pt-2 border-t border-blue-700/60 flex items-center justify-between text-xs text-blue-200">
            <span>WBMOCKTEST.IN — Bangla Job News</span>
            <button
              onClick={() => handleNavClick(onAdminOpen)}
              className="px-3 py-1 bg-blue-900 text-amber-300 rounded-md font-bold flex items-center gap-1"
            >
              <Lock className="w-3 h-3" />
              Admin
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
