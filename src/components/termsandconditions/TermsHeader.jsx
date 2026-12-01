import React from 'react';
import { FaFileContract } from 'react-icons/fa';

const TermsHeader = ({ lastUpdated = 'November 2026' }) => {
  return (
    <div className="bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-700 rounded-3xl p-8 sm:p-10 text-white shadow-xl shadow-emerald-900/15 mb-8">
      <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-4">
        <FaFileContract className="text-emerald-200" />
        <span>Legal &amp; Terms</span>
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
        Terms and Conditions
      </h1>
      <p className="mt-4 text-emerald-50 text-sm sm:text-base leading-relaxed max-w-2xl">
        By accessing or using{' '}
        <a
          href="http://www.ieskollam.in"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-white hover:text-emerald-200"
        >
          www.ieskollam.in
        </a>
        , you agree to be bound by these Terms and Conditions. If you do not agree, please do not use this website.
      </p>
      <p className="mt-4 text-xs text-emerald-200 font-medium">
        Last Updated: {lastUpdated}
      </p>
    </div>
  );
}

export default TermsHeader;