import React from 'react';

const StaticCards = () => {
  const cards = [
    {
      id: 1,
      image: 'https://picsum.photos/id/20/400/300',
      title: 'UI ENGINEERING',
      desc: 'Pixel perfect, always.',
    },
    {
      id: 2,
      image: 'https://picsum.photos/id/36/400/300',
      title: 'PRODUCT STRATEGY',
      desc: 'I think before I build.',
    },
    {
      id: 3,
      image: 'https://picsum.photos/id/42/400/300',
      title: 'CREATIVE DIRECTION',
      desc: 'Vision with execution.',
    }
  ];

  return (
    <div className="flex flex-col h-full text-left">
      <h2 className="text-3xl font-display font-black text-text-main mb-8 tracking-tighter uppercase border-b-2 border-border-main pb-4">Modules</h2>
      <div className="flex flex-col gap-6 flex-1 justify-center">
        {cards.map(card => (
          <div key={card.id} className="flex items-center gap-6 group cursor-pointer">
            <div className="border-2 border-border-main group-hover:border-electric transition-colors p-1 bg-bg-base overflow-hidden relative flex-shrink-0">
              <img 
                src={card.image} 
                alt={card.title} 
                className="w-20 h-20 object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-electric/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="flex-1 border-b-2 border-dashed border-border-main group-hover:border-electric pb-2 transition-colors">
              <h3 className="font-mono font-bold text-text-main group-hover:text-electric transition-colors tracking-widest text-lg">
                {card.title}
              </h3>
              <p className="font-mono text-sm text-text-muted mt-1">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaticCards;
