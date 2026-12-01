import React from 'react';
import { FaShieldAlt } from 'react-icons/fa';

const PrivacyHeader = ({ effectiveDate = 'November 2026' }) => {
  return (
    <div className="bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-700 rounded-3xl p-8 sm:p-10 text-white shadow-xl shadow-emerald-900/15 mb-8">
      <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-4">
        <FaShieldAlt className="text-emerald-200" />
        <span>Legal &amp; Privacy</span>
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
        Privacy Policy
      </h1>
      <p className="mt-4 text-emerald-50 text-sm sm:text-base leading-relaxed max-w-2xl">
        Welcome to IES Kollam. Your privacy is important to us. This Privacy Policy explains how we collect, use, protect, and handle your personal information when you use our website and services.
      </p>
      <p className="mt-4 text-xs text-emerald-200 font-medium">
        Effective Date: {effectiveDate}
      </p>
    </div>
  );
}

export default PrivacyHeader;