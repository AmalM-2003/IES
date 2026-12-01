import React from 'react';
import { FaGlobe, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';

const PrivacyContact = ()  => {
  return (
    <div className="mt-8 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-6">
      <h3 className="text-lg font-bold text-slate-900 mb-2">
        Questions About This Privacy Policy?
      </h3>
      <p className="text-sm text-slate-600 mb-4">
        If you have any questions regarding this Privacy Policy, you may contact us through:
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm font-medium">
        <a
          href="https://www.ieskollam.in"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 bg-white px-4 py-3 rounded-xl border border-emerald-100 text-slate-700 hover:text-emerald-700 hover:border-emerald-300 transition-colors"
        >
          <FaGlobe className="text-emerald-600 shrink-0" />
          <span className="truncate">www.ieskollam.in</span>
        </a>

        <a
          href="mailto:ieskollam@gmail.com"
          className="flex items-center gap-2.5 bg-white px-4 py-3 rounded-xl border border-emerald-100 text-slate-700 hover:text-emerald-700 hover:border-emerald-300 transition-colors"
        >
          <FaEnvelope className="text-emerald-600 shrink-0" />
          <span className="truncate">ieskollam@gmail.com</span>
        </a>

        <a
          href="tel:+919447194388"
          className="flex items-center gap-2.5 bg-white px-4 py-3 rounded-xl border border-emerald-100 text-slate-700 hover:text-emerald-700 hover:border-emerald-300 transition-colors"
        >
          <FaPhoneAlt className="text-emerald-600 shrink-0" />
          <span>+91 94471 94388</span>
        </a>
      </div>
    </div>
  );
}

export default PrivacyContact;