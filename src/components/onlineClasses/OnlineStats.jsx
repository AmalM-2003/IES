import react from 'react';

const OnlineStats = () => {
  return (
    <div className="bg-white border-b border-slate-200 py-10 relative z-30 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100 text-center">
          <div>
            <h4 className="text-3xl font-black text-slate-900 mb-1">10,000+</h4>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">
              Active Students
            </p>
          </div>
          <div>
            <h4 className="text-3xl font-black text-slate-900 mb-1">1,200+</h4>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">
              Mock Tests
            </p>
          </div>
          <div>
            <h4 className="text-3xl font-black text-slate-900 mb-1">98.5%</h4>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">
              Success Rate
            </p>
          </div>
          <div>
            <h4 className="text-3xl font-black text-slate-900 mb-1">24/7</h4>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">
              App Access
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnlineStats;