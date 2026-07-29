import React from 'react';
import { PolicyType } from './PolicyModal';

interface FooterProps {
  onOpenPolicy: (type: PolicyType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPolicy }) => {
  return (
    <footer className="bg-[#083B7A] text-white border-t-4 border-amber-400 mt-12 py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-6 text-center">
        {/* Brand Name */}
        <div>
          <h2 className="text-2xl font-black text-white tracking-wide">
            WBMOCKTEST<span className="text-amber-400">.IN</span>
          </h2>
          <p className="text-xs text-blue-200 mt-1 font-medium max-w-xl mx-auto">
            পশ্চিমবঙ্গের পরীক্ষার্থীদের জন্য ফ্রি সরকারি চাকরির তথ্য, ডেইলি মক টেস্ট এবং আগের বছরের প্রশ্নপত্রের নির্ভরযোগ্য ঠিকানা।
          </p>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-bold text-amber-200">
          <button
            onClick={() => onOpenPolicy('about')}
            className="hover:text-white transition hover:underline"
            id="footer-about-btn"
          >
            About Us
          </button>
          <span className="text-blue-400">|</span>
          <button
            onClick={() => onOpenPolicy('contact')}
            className="hover:text-white transition hover:underline"
            id="footer-contact-btn"
          >
            Contact Us
          </button>
          <span className="text-blue-400">|</span>
          <button
            onClick={() => onOpenPolicy('privacy')}
            className="hover:text-white transition hover:underline"
            id="footer-privacy-btn"
          >
            Privacy Policy
          </button>
          <span className="text-blue-400">|</span>
          <button
            onClick={() => onOpenPolicy('disclaimer')}
            className="hover:text-white transition hover:underline"
            id="footer-disclaimer-btn"
          >
            Disclaimer
          </button>
          <span className="text-blue-400">|</span>
          <button
            onClick={() => onOpenPolicy('terms')}
            className="hover:text-white transition hover:underline"
            id="footer-terms-btn"
          >
            Terms & Conditions
          </button>
        </div>

        {/* Bottom Text */}
        <div className="pt-4 border-t border-blue-900 text-xs text-blue-300 font-medium">
          <p>© WBMOCKTEST.IN — All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
