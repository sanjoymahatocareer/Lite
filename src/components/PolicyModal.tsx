import React from 'react';
import { X, ShieldCheck, Mail, Info, FileText, Scale } from 'lucide-react';

export type PolicyType = 'about' | 'contact' | 'privacy' | 'disclaimer' | 'terms';

interface PolicyModalProps {
  policyType: PolicyType | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyType, onClose }) => {
  if (!policyType) return null;

  const renderContent = () => {
    switch (policyType) {
      case 'about':
        return (
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#083B7A] flex items-center gap-2">
              <Info className="w-5 h-5 text-[#075BB5]" />
              আমাদের সম্পর্কে (About WBMOCKTEST.IN)
            </h3>
            <p className="leading-relaxed">
              <b>WBMOCKTEST.IN</b> হলো পশ্চিমবঙ্গের চাকরিপ্রার্থীদের জন্য একটি নির্ভরযোগ্য বাংলা সরকারি চাকরির তথ্য ও বিনামূল্যে পরীক্ষার মক টেস্ট পিডিএফ পোর্টাল।
            </p>
            <p className="leading-relaxed">
              আমাদের মূল উদ্দেশ্য হলো পশ্চিমবঙ্গ সরকার এবং ভারতের কেন্দ্রীয় সরকারের সমস্ত গুরুত্বপূর্ণ চাকরির সঠিক বিজ্ঞপ্তি, সিলেবাস, বিগত বছরের প্রশ্নপত্র এবং নিখরচায় প্র্যাকটিস সেট পৌঁছে দেওয়া।
            </p>
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#083B7A] flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#075BB5]" />
              যোগাযোগ করুন (Contact Us)
            </h3>
            <p className="leading-relaxed">
              আপনার যেকোনো পরামর্শ, অভিযোগ বা সহযোগিতার জন্য আমাদের ইমেইলে সরাসরি যোগাযোগ করতে পারেন:
            </p>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-md font-bold text-[#083B7A]">
              📧 Email: contact@wbmocktest.in
            </div>
            <p className="text-xs text-slate-500">
              আমরা ২৪ ঘণ্টার মধ্যে সমস্ত বার্তার উত্তর দেওয়ার চেষ্টা করি।
            </p>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#083B7A] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#075BB5]" />
              গোপনীয়তা নীতি (Privacy Policy)
            </h3>
            <p className="leading-relaxed">
              WBMOCKTEST.IN ব্যবহারকারীদের ব্যক্তিস্বার্থ ও গোপনীয়তা রক্ষায় প্রতিশ্রুতিবদ্ধ। আমরা কোনো ব্যক্তিগত সংবেদনশীল তথ্য সংরক্ষণ করি না।
            </p>
            <p className="leading-relaxed">
              আমাদের সাইটে Google AdSense বিজ্ঞাপন প্রদর্শনের জন্য কুকিজ (Cookies) ব্যবহৃত হতে পারে যা থার্ড-পার্টি বিজ্ঞাপন সার্ভারের মাধ্যমে পরিচালিত হয়।
            </p>
          </div>
        );

      case 'disclaimer':
        return (
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#083B7A] flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#075BB5]" />
              দাবি অস্বীকার (Disclaimer)
            </h3>
            <p className="leading-relaxed">
              <b>দাবি অস্বীকার:</b> WBMOCKTEST.IN কোনো সরকারি সংস্থা বা প্রাতিষ্ঠানিক চাকরির দপ্তর নয়। আমরা কেবল তথ্য প্রদানের উদ্দেশ্যে বিভিন্ন সরকারি ওয়েবসাইট ও নোটিফিকেশন থেকে তথ্য সংগ্রহ করে প্রকাশ করি।
            </p>
            <p className="leading-relaxed text-red-600 font-bold">
              যেকোনো চাকরির আবেদনের পূর্বে প্রার্থীদের সংশ্লিষ্ট সরকারি অফিসিয়াল ওয়েবসাইটের মূল বিজ্ঞপ্তি ভালোভাবে পড়ে নেওয়ার অনুরোধ করা হচ্ছে।
            </p>
          </div>
        );

      case 'terms':
        return (
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#083B7A] flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#075BB5]" />
              শর্তাবলী (Terms & Conditions)
            </h3>
            <p className="leading-relaxed">
              WBMOCKTEST.IN ওয়েবসাইটের সমস্ত কনটেন্ট ও পিডিএফ কেবল শিক্ষার্থীদের পরীক্ষার প্রস্তুতি ও সাধারণ তথ্যের জন্য উন্মুক্ত।
            </p>
            <p className="leading-relaxed">
              আমাদের বিনা অনুমতিতে এই ওয়েবসাইটের কোনো উপাদান বাণিজ্যিক উদ্দেশ্যে পুনরুৎপাদন করা নিষেধ।
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full my-auto overflow-hidden border border-blue-200">
        <div className="bg-[#083B7A] text-white p-4 flex items-center justify-between">
          <span className="font-bold text-sm uppercase tracking-wider text-amber-300">
            WBMOCKTEST.IN Policy
          </span>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-full text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 text-xs sm:text-sm text-slate-800 leading-normal">
          {renderContent()}
        </div>

        <div className="bg-slate-100 p-3 text-right border-t border-slate-200">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#083B7A] text-white text-xs font-bold rounded-md"
          >
            বন্ধ করুন (Close)
          </button>
        </div>
      </div>
    </div>
  );
};
