import React from 'react';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const links = [
    { name: 'HOME', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { name: 'ABOUT', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { name: 'GALLERY', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { name: 'CONTACT', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { name: 'SETTINGS', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' }
  ];

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-bg-base/80 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-bg-panel border-r-2 border-border-main text-text-main transform transition-all duration-300 ease-in-out md:translate-x-0 md:static md:flex-shrink-0 flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-6 border-b-2 border-border-main md:hidden">
          <span className="text-xl font-display font-bold tracking-tighter text-text-main">Menu</span>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 border-2 border-border-main text-text-muted hover:text-black hover:bg-electric transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 py-8 px-6 space-y-4 overflow-y-auto no-scrollbar font-mono text-sm tracking-widest font-bold">
          {links.map((link, idx) => (
            <a
              key={link.name}
              href={`#${link.name.toLowerCase()}`}
              className={`group flex items-center gap-4 px-4 py-4 border-2 transition-all duration-200 ${idx === 0 ? 'bg-electric text-black border-electric shadow-[4px_4px_0_0_var(--theme-border-main)]' : 'border-transparent text-text-muted hover:bg-electric hover:text-black hover:border-electric hover:shadow-[4px_4px_0_0_var(--theme-border-main)] hover:-translate-y-1'}`}
            >
              <svg className="w-5 h-5 opacity-70 group-hover:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d={link.icon} />
              </svg>
              {link.name}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
