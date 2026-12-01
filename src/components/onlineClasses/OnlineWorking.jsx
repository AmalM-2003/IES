import react from "react";

const OnlineWorking = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-sm font-bold text-teal-700 uppercase tracking-widest mb-3">
          Onboarding Process
        </h2>
        <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-16 tracking-tight">
          How it Works
        </h3>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-teal-100 before:via-teal-500 before:to-teal-100 text-left">

          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 bg-teal-600 text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 animation">
              1
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow animate-[bounce_7s_infinite]">
              <span className="text-teal-600 font-bold text-xs uppercase tracking-widest mb-2 block">
                Step 1
              </span>
              <h5 className="font-bold text-xl text-slate-900 mb-2">
                Submit Application
              </h5>
              <p className="text-slate-600 font-medium">
                Fill out the quick online admission form. Our team will contact
                you to verify details and complete the fee payment.
              </p>
            </div>
          </div>

          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 bg-teal-600 text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              2
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow animate-[bounce_7s_infinite]">
              <span className="text-teal-600 font-bold text-xs uppercase tracking-widest mb-2 block">
                Step 2
              </span>
              <h5 className="font-bold text-xl text-slate-900 mb-2">
                Get App Access
              </h5>
              <p className="text-slate-600 font-medium">
                Receive your unique login ID and password. Download our mobile
                app or login via web portal instantly.
              </p>
            </div>
          </div>

          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 bg-teal-600 text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              3
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow animate-[bounce_7s_infinite]">
              <span className="text-teal-600 font-bold text-xs uppercase tracking-widest mb-2 block">
                Step 3
              </span>
              <h5 className="font-bold text-xl text-slate-900 mb-2">
                Start Preparing
              </h5>
              <p className="text-slate-600 font-medium">
                Begin with module 1, watch lectures, take mock tests, and join
                the elite group of successful candidates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OnlineWorking;
