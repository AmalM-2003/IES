import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';

const personalItems = [
  'Name',
  'Phone number',
  'Email address',
  'Address',
  'Educational details',
];

const nonPersonalItems = [
  'IP address',
  'Browser type',
  'Device information',
  'Pages visited on our website',
  'Date and time of access',
];

const InfoCollectionCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
      <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-5">
        <h3 className="font-bold text-slate-900 mb-2">Personal Information</h3>
        <p className="text-xs sm:text-sm text-slate-600 mb-3">
          When you fill out forms, contact us, register for courses, or make inquiries, we may collect:
        </p>
        <ul className="space-y-1.5 text-sm">
          {personalItems.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <FaCheckCircle className="text-emerald-500 text-xs shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5">
        <h3 className="font-bold text-slate-900 mb-2">Non-Personal Information</h3>
        <p className="text-xs sm:text-sm text-slate-600 mb-3">
          We may automatically collect:
        </p>
        <ul className="space-y-1.5 text-sm">
          {nonPersonalItems.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <FaCheckCircle className="text-teal-500 text-xs shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default InfoCollectionCards;