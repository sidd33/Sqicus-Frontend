import React from 'react';

const StaticInfo = () => {
  return (
    <div className="flex flex-col h-full justify-between text-left w-full">
      <div className="w-full min-w-0">
        <div className="text-electric font-mono text-sm font-bold tracking-widest mb-4">
          01 / ABOUT
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-black text-text-main mb-6 uppercase tracking-tighter break-words w-full">Manifesto</h2>
        <div className="space-y-4 text-text-muted font-mono text-sm leading-relaxed w-full mb-8 break-words whitespace-normal">
          <p>
            I don't do average. I build sharp, fast, and intentional digital experiences. Every pixel is placed with purpose. Every interaction earns its right to exist. This isn't just an assignment. This is a statement.
          </p>
        </div>
      </div>
      
      {/* Footnote callout */}
      <div className="mt-auto w-full bg-bg-panel border-l-4 border-electric p-4 shadow-[4px_4px_0_0_#ccff00]">
        <p className="font-mono text-xs text-text-main font-medium">
          <span className="text-electric font-bold drop-shadow-sm">Also —</span> hire me for the internship. I'm talented, I'm hungry, and I am ready to build.
        </p>
      </div>
    </div>
  );
};

export default StaticInfo;
