import React, { useState, useEffect } from 'react';

const AutoCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      id: 1,
      bg: 'bg-bg-panel',
      title: 'BUILD. SHIP. REPEAT.',
      text: 'I turn caffeine and code into products that actually work.',
      darkText: true
    },
    {
      id: 2,
      bg: 'bg-electric',
      title: 'DESIGN FIRST.',
      text: 'Because ugly software is a crime we refuse to commit.',
      darkText: true
    },
    {
      id: 3,
      bg: 'bg-bg-base',
      title: 'MOVE FAST.',
      text: 'Deadlines are suggestions. Excellence is not.',
      darkText: true
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="w-full h-full relative overflow-hidden group">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          } ${slide.bg} flex flex-col justify-end text-left p-8 md:p-12 pb-24`}
        >
          <div className="max-w-md">
            <h2 className={`font-display text-3xl md:text-4xl font-black mb-4 tracking-tighter uppercase text-text-main break-words w-full`}>
              {slide.title}
            </h2>
            <p className={`font-mono text-base md:text-lg tracking-wider text-text-muted border-l-4 border-electric pl-4`}>
              {slide.text}
            </p>
          </div>
        </div>
      ))}

      {/* Brutalist Dots */}
      <div className="absolute bottom-8 left-8 z-20 flex space-x-4">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-12 h-3 border-2 transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-border-main border-border-main' 
                : 'bg-transparent border-border-main hover:bg-border-main/20'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default AutoCarousel;
