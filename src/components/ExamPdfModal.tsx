import React, { useState } from 'react';
import { MockTestCategory, PreviousYearPaper, PdfItem } from '../types';
import { X, FileText, Download, Eye, CheckCircle2, Search, ArrowLeft, BookOpen, ExternalLink, HelpCircle } from 'lucide-react';

interface ExamPdfModalProps {
  mockCategory: MockTestCategory | null;
  previousPaper: PreviousYearPaper | null;
  onClose: () => void;
}

export const ExamPdfModal: React.FC<ExamPdfModalProps> = ({
  mockCategory,
  previousPaper,
  onClose
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPdfToView, setSelectedPdfToView] = useState<PdfItem | null>(null);

  if (!mockCategory && !previousPaper) return null;

  const title = mockCategory ? `${mockCategory.title} — All ${mockCategory.pdfCount} PDF Mock Tests` : previousPaper?.title;

  const pdfList: PdfItem[] = mockCategory
    ? mockCategory.pdfs
    : previousPaper
    ? [
        {
          id: previousPaper.id,
          title: previousPaper.title,
          pdfUrl: previousPaper.pdfUrl,
          fileSize: previousPaper.fileSize,
          year: previousPaper.year
        }
      ]
    : [];

  const filteredPdfs = pdfList.filter((pdf) =>
    pdf.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDownload = (pdf: PdfItem) => {
    // Generate simulated download trigger
    const blob = new Blob(
      [
        `WBMOCKTEST.IN — Official Study PDF Material\n\nExam/Subject: ${title}\nPaper Title: ${pdf.title}\nDownload Date: ${new Date().toLocaleDateString()}\n\nSample Questions & Syllabus:\n1. পশ্চিমবঙ্গের বর্তমান মুখ্যমন্ত্রীর নাম কী? (উত্তর: মমতা ব্যানার্জি)\n2. ভারতের ক্ষুদ্রতম রাজ্য কোনটি? (উত্তর: গোয়া)\n3. রেলওয়ে রিক্রুটমেন্ট বোর্ডের প্রতিষ্ঠা সন কত? (উত্তর: 1998)\n\nVisit WBMOCKTEST.IN for daily government job news and free mock tests.`
      ],
      { type: 'application/pdf' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pdf.title.replace(/\s+/g, '_')}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full my-auto overflow-hidden border border-blue-200 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-[#083B7A] text-white p-4 sm:p-5 flex items-center justify-between border-b-4 border-red-500 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-600 flex items-center justify-center shrink-0 shadow-xs">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-black leading-snug">
                {title}
              </h2>
              <p className="text-xs text-amber-300 font-bold mt-0.5">
                WBMOCKTEST.IN — Free Download & Online Practice Papers
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition"
            title="Close"
            id="close-exam-pdf-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search / Filter Bar */}
        <div className="bg-slate-100 p-3 sm:p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="পিডিএফ এর নাম দিয়ে সার্চ করুন (e.g. Mock Test 1)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-300 rounded-md text-xs sm:text-sm focus:outline-hidden focus:border-[#075BB5]"
            />
          </div>
          <span className="text-xs text-slate-600 font-bold shrink-0">
            মোট পিডিএফ: {filteredPdfs.length} টি
          </span>
        </div>

        {/* Content Area */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          {selectedPdfToView ? (
            /* Interactive PDF Viewer / Study Material Box */
            <div className="bg-blue-50/80 border-2 border-blue-300 rounded-lg p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-blue-200 pb-3">
                <button
                  onClick={() => setSelectedPdfToView(null)}
                  className="text-xs font-bold text-[#083B7A] hover:underline flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  পিডিএফ তালিকায় ফিরে যান (Back to List)
                </button>
                <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-xs uppercase">
                  PDF PREVIEW
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-900">
                  {selectedPdfToView.title}
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  পরীক্ষার প্রস্তুতি ও সিলেবাস ভিত্তিক নমুনা প্রশ্ন ও উত্তরমালা (Bengali Language)
                </p>
              </div>

              {/* Sample PDF Document Sheet Preview */}
              <div className="bg-white border border-slate-300 rounded-md p-4 sm:p-6 space-y-4 shadow-inner font-sans text-xs sm:text-sm text-slate-800">
                <div className="text-center border-b pb-3 border-slate-200">
                  <span className="text-[#083B7A] font-black text-base uppercase block">
                    WBMOCKTEST.IN — MOCK TEST PAPER
                  </span>
                  <span className="text-slate-500 text-xs">
                    পূর্ণমান: ১০০ | সময়: ৯০ মিনিট | বিষয়: সাধারণ জ্ঞান, গণিত ও জি.আই
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="p-2.5 bg-slate-50 rounded-md border border-slate-200">
                    <p className="font-bold text-slate-900">
                      প্রশ্ন ১: পশ্চিমবঙ্গ রাজ্যপাল বর্তমানে কে?
                    </p>
                    <p className="text-emerald-700 font-semibold mt-1">
                      [✓] সঠিক উত্তর: ডঃ সি. ভি. আনন্দ বোস
                    </p>
                  </div>

                  <div className="p-2.5 bg-slate-50 rounded-md border border-slate-200">
                    <p className="font-bold text-slate-900">
                      প্রশ্ন ২: প্রথম ভারতীয় নাগরিক হিসেবে কে নোবেল পুরস্কার পেয়েছিলেন?
                    </p>
                    <p className="text-emerald-700 font-semibold mt-1">
                      [✓] সঠিক উত্তর: রবীন্দ্রনাথ ঠাকুর (১৯১৩)
                    </p>
                  </div>

                  <div className="p-2.5 bg-slate-50 rounded-md border border-slate-200">
                    <p className="font-bold text-slate-900">
                      প্রশ্ন ৩: ভারতের বৃহত্তম জাতীয় উদ্যান কোনটি?
                    </p>
                    <p className="text-emerald-700 font-semibold mt-1">
                      [✓] সঠিক উত্তর: হেমিস ন্যাশনাল পার্ক (লদাখ)
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t text-center text-xs text-slate-500">
                  *** সম্পূর্ণ ১০০টি প্রশ্ন এবং সমাধান পেতে নিচের বোতামে ক্লিক করে ফ্রি পিডিএফ ডাউনলোড করুন ***
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setSelectedPdfToView(null)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-md"
                >
                  বন্ধ করুন
                </button>
                <button
                  onClick={() => handleDownload(selectedPdfToView)}
                  className="px-5 py-2 bg-[#DC2626] hover:bg-red-700 text-white text-xs font-bold rounded-md transition flex items-center gap-2 shadow-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>সম্পূর্ণ PDF ডাউনলোড করুন ({selectedPdfToView.fileSize || '2.5 MB'})</span>
                </button>
              </div>
            </div>
          ) : (
            /* PDF List Table */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredPdfs.map((pdf, idx) => (
                <div
                  key={pdf.id}
                  className="p-3 bg-white hover:bg-blue-50/60 border border-slate-200 hover:border-[#075BB5] rounded-lg transition flex items-center justify-between gap-2 shadow-2xs group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-md bg-red-100 text-[#DC2626] flex items-center justify-center shrink-0 font-bold text-xs">
                      {idx + 1}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#083B7A] transition truncate">
                        {pdf.title}
                      </h4>
                      <span className="text-[11px] text-slate-500 font-medium">
                        সাইজ: {pdf.fileSize || '2.4 MB'} | ফ্রি পিডিএফ
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => setSelectedPdfToView(pdf)}
                      className="p-1.5 text-blue-700 hover:bg-blue-100 rounded-md transition text-xs font-semibold flex items-center gap-1"
                      title="অনলাইনে পড়ুন (Preview)"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDownload(pdf)}
                      className="bg-[#DC2626] hover:bg-red-700 text-white text-xs font-bold px-2.5 py-1.5 rounded-md transition flex items-center gap-1 shadow-2xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-100 px-4 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600 shrink-0">
          <span>© WBMOCKTEST.IN — All Study PDFs are 100% Free</span>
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
