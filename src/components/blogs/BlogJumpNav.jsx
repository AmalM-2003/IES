import React from 'react';

export default function BlogJumpNav() {
  const navLinks = [
    { label: 'Overview', href: '#overview' },
    { label: 'Bank & Railway', href: '#bank-railway' },
    { label: 'SSC Exams', href: '#ssc-exams' },
    { label: 'Subject Strategy', href: '#syllabus-strategy' },
    { label: '90-Day Roadmap', href: '#study-roadmap' },
    { label: 'FAQs', href: '#faqs' },
  ];

  return (
    <nav className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center gap-2 overflow-x-auto py-3.5 no-scrollbar">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mr-2 ml-6 shrink-0">
            Jump to:
          </span>
          {navLinks.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              className="px-10 py-1.5 rounded-full text-xs md:text-sm font-bold text-slate-600 hover:bg-teal-50 hover:text-teal-700 transition-colors shrink-0 border border-transparent hover:border-teal-200"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}