import React, { useState } from 'react';

const AnimatedContentSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      id: 1,
      number: '01',
      title: 'STRATEGY',
      desc: '',
      color: 'text-text-main'
    },
    {
      id: 2,
      number: '02',
      title: 'DESIGN',
      desc: '',
      color: 'text-electric'
    },
    {
      id: 3,
      number: '03',
      title: 'DEVELOP',
      desc: '',
      color: 'text-text-main'
    },
    {
      id: 4,
      number: '04',
      title: 'LAUNCH',
      desc: '',
      color: 'text-text-muted'
    }
  ];

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div className="w-full h-full relative group overflow-hidden bg-bg-base flex flex-col justify-between text-left">
      
      {/* Top Bar */}
      <div className="flex justify-between items-center p-8 border-b-2 border-border-main">
        <span className="font-mono text-electric text-sm font-bold tracking-widest">MODULE: ACTIVE</span>
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <div key={idx} className={`w-2 h-2 ${idx === currentIndex ? 'bg-electric' : 'bg-border-main'}`} />
          ))}
        </div>
      </div>

      {/* Slides Container */}
      <div className="relative flex-1 overflow-hidden">
        {slides.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 flex flex-col justify-center p-8 md:p-12 transition-all duration-500 ease-in-out ${
                isActive ? 'translate-x-0 opacity-100' : index < currentIndex ? '-translate-x-full opacity-0' : 'translate-x-full opacity-0'
              }`}
            >
              <span className="font-display text-8xl md:text-9xl font-black text-text-muted/20 absolute bottom-4 right-4 select-none z-0 tracking-tighter">
                {slide.number}
              </span>
              
              <div className="relative z-10 w-full">
                <h3 className={`text-3xl md:text-4xl font-display font-black mb-4 uppercase tracking-tighter break-words w-full ${slide.color}`}>
                  {slide.title}
                </h3>
                {slide.desc && (
                  <p className="font-mono text-text-muted text-base md:text-lg border-l-4 border-electric pl-4 w-full">
                    {slide.desc}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Buttons (Brutalist style) */}
      <div className="grid grid-cols-2 border-t-2 border-border-main">
        <button
          onClick={prevSlide}
          className="p-6 border-r-2 border-border-main hover:bg-electric hover:text-black text-text-main font-mono font-bold tracking-widest transition-colors flex justify-center items-center gap-4"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          PREV
        </button>

        <button
          onClick={nextSlide}
          className="p-6 hover:bg-electric hover:text-black text-text-main font-mono font-bold tracking-widest transition-colors flex justify-center items-center gap-4"
        >
          NEXT
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>

    </div>
  );
};

export default AnimatedContentSlider;
