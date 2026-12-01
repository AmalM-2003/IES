import React from 'react';
import { FaLandmark, FaTrain, FaShieldAlt } from 'react-icons/fa';

const tabs = [
  { id: 'bank', label: 'Banking', icon: FaLandmark },
  { id: 'ssc-railway', label: 'SSC & Railway', icon: FaTrain },
  { id: 'insurance', label: 'Insurance (LIC)', icon: FaShieldAlt }
];

export default function CourseTabs({ activeTab, onSelectTab }) {
  return (
    <div className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-slate-200/70 shadow-[0_4px_20px_-8px_rgba(15,23,42,0.08)]">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl py-3.5">
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Course Categories"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1.5 bg-slate-100/90 border border-slate-200/80 rounded-full shadow-inner"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex items-center gap-2.5 px-5 sm:px-7 py-2.5 rounded-full text-sm font-bold tracking-tight transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-teal-900 to-teal-800 text-white shadow-[0_4px_14px_rgba(13,148,136,0.3)]'
                      : 'text-slate-600 hover:text-teal-950 hover:bg-white/80'
                  }`}
                >
                  <Icon
                    className={`text-sm transition-colors ${
                      isActive ? 'text-emerald-400' : 'text-teal-700'
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}