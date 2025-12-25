'use client';

import { useState } from 'react';
import Link from 'next/link';

interface PortfolioCompany {
  name: string;
  logo: string;
  category: string;
  description: string;
  slug: string;
}

const portfolioCompanies: PortfolioCompany[] = [
  {
    name: 'Neurable',
    logo: '/images/portfolio/neurable.avif',
    category: 'Brain-Computer Interface',
    description: 'Everyday brain-computer interfaces',
    slug: 'neurable',
  },
  {
    name: 'DressX',
    logo: '/images/portfolio/dressx.avif',
    category: 'Digital Fashion',
    description: 'Digital fashion for the metaverse',
    slug: 'dressx',
  },
  {
    name: 'Paradromics',
    logo: '/images/portfolio/paradromics.png',
    category: 'Neurotechnology',
    description: 'High-bandwidth brain-data interfaces',
    slug: 'paradromics',
  },
  {
    name: 'ShapesXR',
    logo: '/images/portfolio/shapesxr.svg',
    category: 'XR Design',
    description: '3D design tools for spatial computing',
    slug: 'shapesxr',
  },
  {
    name: 'LIV',
    logo: '/images/portfolio/liv.svg',
    category: 'Mixed Reality',
    description: 'Mixed reality video platform',
    slug: 'liv',
  },
  {
    name: 'Aexlab',
    logo: '/images/portfolio/aexlab.svg',
    category: 'VR Gaming',
    description: 'Immersive VR gaming experiences',
    slug: 'aexlab',
  },
  {
    name: 'Tripp',
    logo: '/images/portfolio/tripp.svg',
    category: 'Wellness Tech',
    description: 'Digital wellness and meditation',
    slug: 'tripp',
  },
  {
    name: 'Zibra AI',
    logo: '/images/portfolio/zibra.svg',
    category: 'AI',
    description: 'Real-time AI for 3D graphics',
    slug: 'zibra',
  },
  {
    name: 'Sloyd',
    logo: '/images/portfolio/sloyd.svg',
    category: 'Generative AI',
    description: 'AI-powered 3D asset creation',
    slug: 'sloyd',
  },
  {
    name: 'Cognitive3D',
    logo: '/images/portfolio/cognitive3d.png',
    category: 'Analytics',
    description: 'Spatial analytics platform',
    slug: 'cognitive3d',
  },
];

const PortfolioCard = ({ company }: { company: PortfolioCompany }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={`/portfolio/${company.slug}`}
      className="group relative block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d] rounded-2xl p-6 border border-white/5 hover:border-[#c8ff00]/30 transition-all duration-300 overflow-hidden aspect-square flex flex-col justify-between">
        {/* Background Glow */}
        <div
          className={`absolute inset-0 bg-gradient-to-br from-[#c8ff00]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        ></div>

        {/* Category Tag */}
        <div className="relative z-10">
          <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400 uppercase tracking-wider">
            {company.category}
          </span>
        </div>

        {/* Logo */}
        <div className="relative z-10 flex-1 flex items-center justify-center py-6">
          <img
            src={company.logo}
            alt={company.name}
            className="max-h-16 max-w-full object-contain filter brightness-0 invert opacity-80 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110"
          />
        </div>

        {/* Company Info */}
        <div className="relative z-10">
          <h3 className="text-white font-semibold text-lg mb-1">{company.name}</h3>
          <p className="text-gray-500 text-sm">{company.description}</p>
        </div>

        {/* Arrow indicator */}
        <div
          className={`absolute bottom-6 right-6 w-10 h-10 rounded-full bg-[#c8ff00] flex items-center justify-center transform transition-all duration-300 ${
            isHovered ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
          }`}
        >
          <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Link>
  );
};

const Portfolio = () => {
  return (
    <section className="py-24 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <span className="text-[#c8ff00] text-sm uppercase tracking-widest mb-4 block">
              Our Portfolio
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Investing in the
              <span className="block text-[#c8ff00]">future of technology</span>
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-white hover:text-[#c8ff00] transition-colors group"
          >
            View all companies
            <svg
              className="w-5 h-5 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {portfolioCompanies.slice(0, 8).map((company) => (
            <PortfolioCard key={company.slug} company={company} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
