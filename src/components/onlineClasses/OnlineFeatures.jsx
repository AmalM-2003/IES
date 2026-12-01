import React from 'react';


import features from '../../data/onlineFeatures'

const OnlineFeatures = () => {
  return (
    <section className="py-24 bg-slate-50 relative">
      
      <style>
        {`
          @keyframes sequenceCardGlow {
            0%, 100% {
              border-color: #f1f5f9; /* slate-100 */
              box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05); /* normal shadow-sm */
            }
            8%, 15% {
              border-color: #10b981; /* emerald-500 */
              box-shadow: 0 0 25px -5px rgba(16, 185, 129, 0.4), inset 0 0 15px -5px rgba(16, 185, 129, 0.1);
            }
            25% {
              border-color: #f1f5f9;
              box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
            }
          }
          
          @keyframes sequenceIconGlow {
            0%, 100% {
              background-color: #f0fdfa; /* teal-50 */
              color: #0f766e; /* teal-700 */
              transform: scale(1);
            }
            8%, 15% {
              background-color: #0d9488; /* teal-600 */
              color: #ffffff;
              transform: scale(1.15);
              box-shadow: 0 10px 15px -3px rgba(13, 148, 136, 0.4);
            }
            25% {
              background-color: #f0fdfa;
              color: #0f766e;
              transform: scale(1);
            }
          }

          .animate-card-travel {
            animation: sequenceCardGlow 9s infinite ease-in-out;
          }
          .animate-icon-travel {
            animation: sequenceIconGlow 9s infinite ease-in-out;
          }
        `}
      </style>

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-teal-700 uppercase tracking-widest mb-3">
            Everything You Need
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            The Complete Digital Arsenal
          </h3>
          <p className="text-slate-600 text-lg mt-6 font-medium">
            We haven't just uploaded videos; we've built an entire digital
            ecosystem designed to keep you focused, track your progress, and
            ensure your selection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            
            const Icon = feature.icon
            const animationDelay = `${idx * 1.5}s`;

            return (
              <div
                key={idx}
                className="bg-white p-8 rounded-[2rem] border-2 border-slate-100 shadow-sm transition-transform duration-300 group hover:-translate-y-1 animate-card-travel"
                style={{ animationDelay }} 
              >
                <div 
                  className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-700 mb-6 transition-all duration-300 animate-icon-travel group-hover:bg-teal-600 group-hover:text-white group-hover:scale-110"
                  style={{ animationDelay }} 
                >
                 <Icon size={24} />
                </div>
                
                <h4 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h4>
                <p className="text-slate-600 font-medium leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OnlineFeatures;