import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';

const TermsSection = ({ number, title, intro, items = [], children }) => {
  return (
    <section>
      <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3 mb-3">
        <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 text-sm font-extrabold flex items-center justify-center shrink-0">
          {number}
        </span>
        {title}
      </h2>

      {intro && <p className="text-sm sm:text-base mb-3">{intro}</p>}

      {items.length > 0 && (
        <ul className="space-y-2.5 text-sm sm:text-base pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <FaCheckCircle className="text-emerald-500 text-sm mt-1 shrink-0" />
              <span>
                {typeof item === 'string' ? (
                  item
                ) : (
                  <>
                    <strong className="text-slate-900">{item.label}:</strong> {item.text}
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}

      {children}
    </section>
  );
}

export default TermsSection;