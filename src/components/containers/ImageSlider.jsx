import React, { useState } from 'react';

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    { id: 1, url: 'https://picsum.photos/id/1018/800/600', caption: 'BRAND IDENTITY' },
    { id: 2, url: 'https://picsum.photos/id/1015/800/600', caption: 'WEB PLATFORM' },
    { id: 3, url: 'https://picsum.photos/id/1036/800/600', caption: 'MOBILE EXPERIENCE' },
    { id: 4, url: 'https://picsum.photos/id/1043/800/600', caption: 'DESIGN SYSTEM' },
  ];

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div className="w-full h-full relative group bg-bg-base">
      {/* Top Bar Label aligned with p-8 grid */}
      <div className="absolute top-8 left-8 z-20 pointer-events-none">
        <span className="font-mono text-electric text-sm font-bold tracking-widest bg-bg-panel px-3 py-1 border-2 border-border-main shadow-[4px_4px_0_0_var(--theme-border-main)]">
          03 / WORK
        </span>
      </div>

      <div className="w-full h-full overflow-hidden relative">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-500 ease-in-out ${
              index === currentIndex ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-110 z-0'
            }`}
          >
            <img 
              src={slide.url} 
              alt={slide.caption} 
              className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
            />
            {/* Brutalist Label aligned with p-8 grid */}
            <div className="absolute bottom-24 left-8 bg-electric text-black border-2 border-border-main px-4 py-2 shadow-[4px_4px_0_0_var(--theme-border-main)]">
              <p className="font-mono font-bold tracking-widest text-sm uppercase">
                {slide.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-0 bottom-0 bg-bg-panel border-t-2 border-r-2 border-border-main hover:bg-electric text-text-main hover:text-black p-4 transition-all duration-200 z-20"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-0 bottom-0 bg-bg-panel border-t-2 border-l-2 border-border-main hover:bg-electric text-text-main hover:text-black p-4 transition-all duration-200 z-20"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};

export default ImageSlider;
