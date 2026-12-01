import React, { useEffect } from 'react';
import { FaBell, FaTimes } from 'react-icons/fa';

const  UpdatesModal = ({ isOpen, onClose, updatesList }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-[2rem] w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl relative animate-[fadeIn_0.2s_ease-out]">
        <div className="p-6 md:p-8 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900">All Updates</h3>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-slate-100 hover:bg-red-100 text-slate-500 hover:text-red-600 rounded-full flex items-center justify-center transition-colors"
          >
            <FaTimes size={18} />
          </button>
        </div>

        <div className="p-6 md:p-8 overflow-y-auto space-y-4">
          {[...updatesList].reverse().map((update) => (
            <div 
              key={update.id} 
              className="group bg-slate-50 p-5 rounded-2xl border border-gray-200 hover:border-emerald-300 transition-all duration-300 cursor-pointer flex items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0 text-emerald-700">
                  <FaBell size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-base leading-snug group-hover:text-teal-800 transition-colors">
                    {update.title}
                  </h4>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
      <div 
        className="absolute inset-0 z-[-1]" 
        onClick={onClose}
      ></div>
    </div>
  );
}

export default UpdatesModal;