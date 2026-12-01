import React from 'react';
import { Link } from 'react-router-dom';
import { FaListUl, FaBell, FaChevronRight, FaTags } from 'react-icons/fa';

export default function Sidebar() {
  const tableOfContents = [
    { label: '1. Exam Overview', href: '#overview' },
    { label: '2. Banking Exams (IBPS/SBI)', href: '#bank-exams' },
    { label: '3. SSC Exams (CGL/CHSL)', href: '#ssc-exams' },
    { label: '4. Railway Exams (RRB)', href: '#railway-exams' },
    { label: '5. Subject-Wise Strategy', href: '#syllabus-strategy' },
    { label: '6. 90-Day Study Roadmap', href: '#study-roadmap' },
    { label: '7. Frequently Asked Questions', href: '#faqs' },
  ];

  const popularTags = [
    'Quantitative Aptitude', 'Current Affairs', 'Reasoning', 
    'English Grammar', 'Kerala Govt Jobs', 'Syllabus', 'Mock Tests'
  ];

  return (
    <aside className="w-full lg:w-1/3">
      <div className="lg:sticky lg:top-24 space-y-8">
        
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h4 className="font-extrabold text-slate-900 mb-4 uppercase tracking-wide text-sm flex items-center gap-2">
            <FaListUl className="text-teal-600" /> On This Page
          </h4>
          <ul className="space-y-1.5">
            {tableOfContents.map((item, i) => (
              <li key={i}>
                <a
                  href={item.href}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-teal-50 text-slate-600 hover:text-teal-700 font-semibold transition-colors text-sm group"
                >
                  <FaChevronRight className="text-[10px] opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gradient-to-br from-teal-900 to-slate-900 p-6 rounded-2xl border border-teal-800 shadow-lg text-white">
          <h4 className="font-extrabold mb-5 uppercase tracking-wide text-sm flex items-center gap-2 text-emerald-400">
            <FaBell className="animate-pulse" /> Latest Notifications
          </h4>
          <ul className="space-y-4">
            <li className="border-b border-teal-800/50 pb-3">
              <span className="text-[10px] text-teal-300 font-bold uppercase tracking-widest block mb-1">Oct 26, 2026</span>
              <p className="font-semibold text-sm text-white/90">IBPS Clerk Main Exam Admit Card Released</p>
            </li>
            <li className="border-b border-teal-800/50 pb-3">
              <span className="text-[10px] text-teal-300 font-bold uppercase tracking-widest block mb-1">Oct 20, 2026</span>
              <p className="font-semibold text-sm text-white/90">SSC CHSL Final Vacancy List Updated</p>
            </li>
            <li>
              <span className="text-[10px] text-teal-300 font-bold uppercase tracking-widest block mb-1">Oct 15, 2026</span>
              <p className="font-semibold text-sm text-white/90">RRB ALP Stage 2 Syllabus Modifications</p>
            </li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h4 className="font-extrabold text-slate-900 mb-4 uppercase tracking-wide text-sm flex items-center gap-2">
            <FaTags className="text-teal-600" /> Key Topics Covered
          </h4>
          <div className="flex flex-wrap gap-2">
            {popularTags.map((tag, idx) => (
              <span
                key={idx}
                className="bg-slate-50 border border-slate-200 text-slate-600 text-xs font-bold px-3 py-1.5 rounded-lg"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-teal-50 p-6 rounded-2xl border border-teal-100 shadow-sm text-center">
          <h4 className="font-extrabold text-slate-900 mb-2">Ready to Start Preparing?</h4>
          <p className="text-slate-600 text-sm mb-5 font-medium">
            Join our next batch at IES Academy, Kollam for structured coaching and mock tests.
          </p>
          <Link
            to="/admissions"
            className="inline-block w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition-colors shadow-md"
          >
            Apply Online Now
          </Link>
        </div>

      </div>
    </aside>
  );
}