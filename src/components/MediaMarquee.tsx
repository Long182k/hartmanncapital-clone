'use client';

const mediaLogos = [
  { name: 'Forbes', src: '/images/media/forbes.svg' },
  { name: 'CNBC', src: '/images/media/cnbc.svg' },
  { name: 'TechCrunch', src: '/images/media/techcrunch.svg' },
  { name: 'CoinTelegraph', src: '/images/media/cointelegraph.svg' },
  { name: 'CoinDesk', src: '/images/media/coindesk.svg' },
  { name: 'Barrons', src: '/images/media/barrons.svg' },
  { name: 'VentureBeat', src: '/images/media/venturebeat.svg' },
  { name: 'Blockworks', src: '/images/media/blockworks.svg' },
  { name: 'FAZ', src: '/images/media/faz.svg' },
  { name: 'Cash', src: '/images/media/cash.svg' },
];

const MediaMarquee = () => {
  // Duplicate logos for seamless infinite scroll
  const allLogos = [...mediaLogos, ...mediaLogos];

  return (
    <section className="py-16 bg-black border-t border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <p className="text-center text-gray-500 text-sm uppercase tracking-widest">
          Featured In
        </p>
      </div>

      <div className="relative">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10"></div>

        {/* Marquee container */}
        <div className="flex animate-marquee">
          {allLogos.map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex-shrink-0 mx-10 flex items-center justify-center"
            >
              <img
                src={logo.src}
                alt={logo.name}
                className="h-6 md:h-8 w-auto opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default MediaMarquee;
