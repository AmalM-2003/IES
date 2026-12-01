import React from 'react';

const refundRules = [
  {
    label: 'Online courses',
    text: 'All fees paid for online courses are strictly non-refundable once enrollment is completed.',
  },
  {
    label: 'Offline batches',
    text: 'Admission, registration, and tuition fees for classroom batches are non-refundable and non-transferable.',
  },
  {
    label: 'Policy note',
    text: 'We do not offer refunds under any circumstances. Please verify course details and batch timings before making a payment.',
  },
];

const RefundPolicyBox = () => {
  return (
    <div className="mt-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl p-5">
      <h3 className="font-bold text-slate-900 mb-2.5">Refund Policy</h3>
      <ul className="space-y-2 text-sm">
        {refundRules.map((rule) => (
          <li key={rule.label} className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
            <span>
              <strong className="text-slate-900">{rule.label}:</strong> {rule.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RefundPolicyBox;