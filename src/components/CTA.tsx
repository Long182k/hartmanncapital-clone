'use client';

import Link from 'next/link';

const CTA = () => {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-black via-[#0a0a0a] to-black relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c8ff00]/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <span className="inline-block px-4 py-1.5 bg-[#c8ff00]/10 text-[#c8ff00] rounded-full text-sm font-medium mb-6">
          Limited LP Spots Available
        </span>
        
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Ready to invest in the
          <span className="block text-[#c8ff00]">future of technology?</span>
        </h2>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Join our network of forward-thinking investors and gain access to 
          exclusive opportunities in XR, AI, and emerging technologies.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/invest"
            className="group bg-[#c8ff00] text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#b3e600] transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-[#c8ff00]/20"
          >
            Start Your Application
            <svg
              className="w-5 h-5 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
          <Link
            href="/faq"
            className="text-white border border-white/30 px-8 py-4 rounded-full text-lg font-medium hover:bg-white/10 transition-all"
          >
            Learn More
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-gray-500 text-sm">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#c8ff00]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>SEC Registered</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#c8ff00]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Accredited Investors Only</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#c8ff00]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Proven Track Record</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
