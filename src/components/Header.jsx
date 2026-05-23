import React from 'react';

const Header = ({ onMenuClick, isDark, setIsDark }) => {
  return (
    <header className="bg-bg-base border-b-2 border-border-main sticky top-0 z-30 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo - Always extreme left */}
          <div className="flex-none flex justify-start">
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-electric flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff]">
                <span className="text-black font-display font-bold text-xl">S</span>
              </div>
              <span className="text-lg font-display font-black text-text-main tracking-tighter uppercase">
                Sciqus.Intern
              </span>
            </a>
          </div>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden md:flex flex-1 justify-center space-x-12">
            {['HOME', 'WORK', 'SERVICES', 'CONTACT'].map(item => (
              <a
                key={item}
                href="#"
                className="text-text-muted font-mono font-bold text-sm uppercase tracking-widest hover:text-electric hover:-translate-y-1 transition-all duration-200"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right Actions - Theme Toggle & Mobile Menu */}
          <div className="flex flex-none items-center justify-end gap-4">
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-3 text-text-main border-2 border-border-main hover:text-black hover:bg-electric hover:border-electric transition-all shadow-[4px_4px_0_0_var(--theme-border-main)] hover:shadow-none"
              aria-label="Toggle Theme"
            >
              {isDark ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* Mobile menu button - Right side on mobile */}
            <button
              onClick={onMenuClick}
              className="p-2 border-2 border-transparent text-text-muted hover:text-electric hover:border-electric transition-colors md:hidden"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Settings button - Desktop only */}
            <button className="p-3 text-text-main border-2 border-border-main hover:text-black hover:bg-electric hover:border-electric transition-all shadow-none hover:shadow-[4px_4px_0_0_var(--theme-border-main)] hidden md:block">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
