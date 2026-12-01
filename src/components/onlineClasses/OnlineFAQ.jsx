import {react,useState} from "react";

import { FaChevronDown} from 'react-icons/fa';

import faqs from '../../data/onlineFaq';

  const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden transition-all duration-300">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full text-left p-6 flex justify-between items-center focus:outline-none group"
        >
          <h4 className="font-bold text-slate-900 group-hover:text-teal-700 transition-colors pr-4">
            {question}
          </h4>
          <div
            className={`w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 bg-teal-50 text-teal-700" : "text-slate-400"}`}
          >
            <FaChevronDown size={14} />
          </div>
        </button>
        <div
          className={`transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <p className="p-6 pt-0 text-slate-600 leading-relaxed font-medium">
            {answer}
          </p>
        </div>
      </div>
    );
  };

const OnlineFAQ = () => {
  return (
    <section className="py-24 bg-white border-t border-slate-200">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-teal-700 uppercase tracking-widest mb-3">
            Got Questions?
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.q} answer={faq.a} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OnlineFAQ
