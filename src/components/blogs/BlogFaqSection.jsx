import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaQuestionCircle, FaChevronDown, FaArrowRight } from 'react-icons/fa';

export default function BlogFaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: "Can I prepare for Bank, SSC, and Railway exams together?",
      a: "Yes. Roughly 70% of the syllabus (Arithmetic, Reasoning, and Current Affairs) overlaps. With a structured coaching plan, you can build a common core and then specialize in Banking Puzzles or SSC Advance Maths depending on the upcoming notification."
    },
    {
      q: "Is 6 months enough to crack a government exam as a beginner?",
      a: "With 4 to 6 hours of focused daily study, proper mentorship, and regular mock test analysis, 6 months is an ideal timeframe to become exam-ready for Clerk, SSC CHSL/CGL, and RRB NTPC exams."
    },
    {
      q: "Are online classes as effective as offline classroom coaching?",
      a: "Both formats work well when paired with discipline. Offline classes offer direct peer competition and classroom structure, while live online classes provide flexibility and recorded sessions for unlimited revision."
    }
  ];

  return (
    <section id="faqs" className="py-16 bg-slate-50 border-t border-slate-200/60 scroll-mt-16">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 text-teal-700 font-bold text-xs uppercase tracking-widest mb-2">
              <FaQuestionCircle /> Common Doubts
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-6">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-900 hover:text-teal-700 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <FaChevronDown
                      className={`text-teal-600 shrink-0 ml-4 transition-transform duration-300 ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-5 text-sm text-slate-600 border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-4 bg-gradient-to-br from-teal-800 to-teal-950 text-white p-8 rounded-3xl shadow-xl">
            <h3 className="text-2xl font-extrabold mb-3">Ready to Start Preparing?</h3>
            <p className="text-teal-100/85 text-sm mb-6 leading-relaxed">
              Join our next batch at IES Academy, Kollam for structured classroom or live online coaching, daily mock tests, and personal mentorship.
            </p>
            <Link
              to="/admissions"
              className="inline-flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold py-3.5 rounded-xl transition-colors shadow-md animate-[bounce_6s_infinite]"
            >
              Apply Online Now <FaArrowRight className="text-xs" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}