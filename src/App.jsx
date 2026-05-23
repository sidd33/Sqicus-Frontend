import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import AutoCarousel from './components/containers/AutoCarousel';
import StaticInfo from './components/containers/StaticInfo';
import ImageSlider from './components/containers/ImageSlider';
import StaticCards from './components/containers/StaticCards';
import ActionButtons from './components/containers/ActionButtons';
import AnimatedContentSlider from './components/containers/AnimatedContentSlider';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Apply dark class to document root
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="h-screen w-full overflow-hidden bg-bg-base text-text-main flex flex-col font-mono selection:bg-electric selection:text-black transition-colors duration-300">
      <Header onMenuClick={() => setIsSidebarOpen(true)} isDark={isDark} setIsDark={setIsDark} />
      
      <div className="flex-1 flex overflow-hidden relative">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8 w-full relative z-0 no-scrollbar pb-24">
          <div className="max-w-7xl mx-auto">
            {/* The CSS Grid for the 6 containers */}
            <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 md:gap-8 min-h-[calc(100vh-10rem)]">
              
              <div className="bg-bg-panel border-2 border-border-main shadow-[8px_8px_0_0_rgba(204,255,0,0.2)] hover:shadow-[8px_8px_0_0_#ccff00] transition-all duration-300 overflow-hidden flex flex-col relative min-h-[450px]">
                <AutoCarousel />
              </div>
              
              <div className="bg-bg-base border-2 border-border-main border-l-8 border-l-electric p-8 flex flex-col min-h-[350px] transition-colors duration-300 overflow-hidden">
                <StaticInfo />
              </div>

              <div className="bg-bg-panel border-2 border-border-main overflow-hidden relative flex flex-col min-h-[400px] transition-colors duration-300">
                <ImageSlider />
              </div>

              <div className="bg-bg-panel border-2 border-border-main p-8 flex flex-col min-h-[350px] transition-colors duration-300">
                <StaticCards />
              </div>

              <div className="bg-electric border-2 border-electric p-8 flex flex-col justify-center items-center relative min-h-[300px] transition-colors duration-300">
                <ActionButtons />
              </div>

              <div className="bg-bg-panel border-2 border-border-main overflow-hidden relative flex flex-col min-h-[450px] transition-colors duration-300">
                <AnimatedContentSlider />
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
