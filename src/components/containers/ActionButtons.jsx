import React, { useState } from 'react';

const ActionButtons = () => {
  const [modalContent, setModalContent] = useState(null);

  const handleAction = (type) => {
    setModalContent(type === 'A' ? "Let's build something. Reach out to me at siddharthaswamy08@gmail.com" : "Scroll up. It's right there.");
  };

  return (
    <div className="flex flex-col justify-center h-full w-full relative z-10 text-left">
      <h2 className="text-3xl md:text-4xl font-display font-black text-text-main mb-10 tracking-tighter uppercase drop-shadow-md break-words w-full">
        QUICK ACTIONS
      </h2>

      <div className="flex flex-col w-full gap-6">
        <button
          onClick={() => handleAction('A')}
          className="w-full text-left bg-electric text-black hover:bg-[#b3e600] font-mono font-bold py-4 px-6 border-2 border-border-main shadow-[6px_6px_0_0_var(--theme-border-main)] hover:shadow-[2px_2px_0_0_var(--theme-border-main)] hover:translate-y-1 hover:translate-x-1 transition-all uppercase tracking-widest text-sm flex justify-between items-center"
        >
          <span>START A PROJECT</span>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>

        <button
          onClick={() => handleAction('B')}
          className="w-full text-left bg-transparent hover:bg-text-main text-text-main hover:text-bg-panel font-mono font-bold py-4 px-6 border-4 border-text-main shadow-[6px_6px_0_0_var(--theme-text-main)] hover:shadow-[2px_2px_0_0_var(--theme-text-main)] hover:translate-y-1 hover:translate-x-1 transition-all uppercase tracking-widest text-sm flex justify-between items-center"
        >
          <span>VIEW MY WORK</span>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>

      {/* Dark Brutalist Modal */}
      {modalContent && (
        <div className="fixed inset-0 bg-bg-base/90 z-50 flex items-center justify-center p-4">
          <div className="bg-electric border-4 border-border-main shadow-[16px_16px_0_0_var(--theme-border-main)] p-8 max-w-md w-full animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-8 border-b-4 border-border-main pb-4">
              <h3 className="text-2xl font-display font-black text-black uppercase tracking-tighter">Status Report</h3>
              <div className="w-4 h-4 bg-black rounded-full animate-pulse"></div>
            </div>

            <p className="font-mono text-black font-bold mb-10 text-lg break-words">
              {'>'} {modalContent}
            </p>

            <button
              onClick={() => setModalContent(null)}
              className="w-full text-left bg-black hover:bg-zinc-800 text-electric font-mono font-bold py-4 px-6 border-2 border-black uppercase tracking-widest transition-colors shadow-[4px_4px_0_0_#fff] hover:shadow-[2px_2px_0_0_#fff] hover:translate-y-0.5 hover:translate-x-0.5 flex justify-between items-center"
            >
              <span>Acknowledge</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActionButtons;
