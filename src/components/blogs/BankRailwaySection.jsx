import React from 'react';
import { FaUniversity, FaTrain, FaCheckCircle } from 'react-icons/fa';

export default function BankRailwaySection() {
  return (
    <section id="bank-railway" className="py-12 bg-white border-y border-slate-100 scroll-mt-16">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/70 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-teal-900 text-emerald-400 flex items-center justify-center text-lg">
                  <FaUniversity />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Banking Exams (IBPS, SBI &amp; RBI)
                </h2>
              </div>
              <p className="mb-6 text-sm md:text-base">
                Banking exams are among the fastest recruitment cycles in India, often completing the entire process from notification to final joining within 6 to 8 months.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-slate-100">
                  <h3 className="font-bold text-slate-900 text-sm mb-2">Major Notifications</h3>
                  <ul className="space-y-1.5 text-xs md:text-sm">
                    <li>&bull; <strong>SBI PO &amp; Clerk</strong></li>
                    <li>&bull; <strong>IBPS PO &amp; Clerk</strong></li>
                    <li>&bull; <strong>IBPS RRB</strong> (Officer/Assistant)</li>
                    <li>&bull; <strong>RBI Assistant &amp; Grade B</strong></li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100">
                  <h3 className="font-bold text-slate-900 text-sm mb-2">Selection Stages</h3>
                  <ul className="space-y-1.5 text-xs md:text-sm">
                    <li>&bull; <strong>Phase 1:</strong> Prelims (Speed)</li>
                    <li>&bull; <strong>Phase 2:</strong> Mains (Merit)</li>
                    <li>&bull; <strong>Phase 3:</strong> Interview (PO only)</li>
                    <li>&bull; <strong>Eligibility:</strong> Any Degree</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="p-8 rounded-3xl bg-teal-50/50 border border-teal-100 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-lg">
                  <FaTrain />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Railway Recruitment (RRB)
                </h2>
              </div>
              <p className="mb-6 text-sm md:text-base">
                Indian Railways is one of the world&apos;s largest employers. RRB exams are especially popular because most non-technical posts <strong>do not include an English language section</strong>, focusing instead on Maths, Reasoning, and General Science.
              </p>

              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3 bg-white/80 p-3.5 rounded-xl border border-teal-100/70">
                  <FaCheckCircle className="text-emerald-600 mt-1 shrink-0" />
                  <span><strong>RRB NTPC:</strong> Station Masters, Goods Guards, Commercial Clerks, and Typists (12th &amp; Graduate).</span>
                </li>
                <li className="flex items-start gap-3 bg-white/80 p-3.5 rounded-xl border border-teal-100/70">
                  <FaCheckCircle className="text-emerald-600 mt-1 shrink-0" />
                  <span><strong>RRB ALP &amp; Technician:</strong> Technical posts for ITI, Diploma, and Engineering candidates.</span>
                </li>
                <li className="flex items-start gap-3 bg-white/80 p-3.5 rounded-xl border border-teal-100/70">
                  <FaCheckCircle className="text-emerald-600 mt-1 shrink-0" />
                  <span><strong>RRB Group D:</strong> Level 1 track and operational roles (10th / ITI).</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}