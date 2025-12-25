'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isOfferingsOpen, setIsOfferingsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/about', label: 'About' },
    { href: '/insights', label: 'Insights' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#080618]/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-5 flex items-center justify-between">
        {/* Logo - Icon on left */}
        <Link href="/" className="flex items-center gap-0 group">
          <div className="transition-transform group-hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" viewBox="0 0 60 62" fill="none">
              <path d="M4.96417 0.588257C5.4297 0.588257 5.80894 0.967496 5.80894 1.43303V26.5945C5.80894 27.06 5.42743 27.4393 4.96417 27.4393C4.49863 27.4393 4.1194 27.06 4.1194 26.5945V1.43303C4.1194 0.967496 4.49863 0.588257 4.96417 0.588257ZM9.92833 12.5604V22.491C9.92833 22.9565 9.5491 23.3358 9.08356 23.3358C8.61803 23.3358 8.23879 22.9543 8.23879 22.491V12.5604C8.23879 12.0949 8.61803 11.7156 9.08356 11.7156C9.5491 11.7156 9.92833 12.0949 9.92833 12.5604ZM22.2843 26.0131V38.0262C22.2843 38.4917 21.905 38.8732 21.4395 38.8732C20.9739 38.8732 20.5947 38.4917 20.5947 38.0262V22.5001C20.5947 22.0345 20.9739 21.6553 21.4395 21.6553C21.905 21.6553 22.2843 22.0368 22.2843 22.5001V26.0131ZM26.4014 52.7007C26.4014 53.1662 26.0221 53.5454 25.5566 53.5454C25.0911 53.5454 24.7118 53.1639 24.7118 52.7007V23.4357C24.7118 22.9702 25.0911 22.5909 25.5566 22.5909C26.0221 22.5909 26.4014 22.9702 26.4014 23.4357V52.7007ZM29.6737 15.3899C30.1393 15.3899 30.5185 15.7714 30.5185 16.2347V33.0506C30.5185 33.5162 30.1393 33.8954 29.6737 33.8954C29.2082 33.8954 28.829 33.5139 28.829 33.0506V16.2347C28.829 15.7692 29.2082 15.3899 29.6737 15.3899ZM14.0455 17.8425V28.3408C14.0455 28.8063 13.6662 29.1856 13.2007 29.1856C12.7352 29.1856 12.3559 28.8041 12.3559 28.3408V17.8425C12.3559 17.377 12.7352 16.9977 13.2007 16.9977C13.6662 16.9977 14.0455 17.3792 14.0455 17.8425ZM18.1649 21.678V33.691C18.1649 34.1566 17.7856 34.5381 17.3201 34.5381C16.8546 34.5381 16.4753 34.1566 16.4753 33.691V20.2451C16.4753 19.7796 16.8546 19.4003 17.3201 19.4003C17.7856 19.4003 18.1649 19.7818 18.1649 20.2451V21.678ZM29.6737 38.5507C30.1393 38.5507 30.5185 38.9322 30.5185 39.3955V60.567C30.5185 61.0326 30.1393 61.4118 29.6737 61.4118C29.2082 61.4118 28.829 61.0303 28.829 60.567V39.3955C28.829 38.93 29.2082 38.5507 29.6737 38.5507ZM58.505 4.94837C58.0394 4.94837 57.6602 5.32988 57.6602 5.79314V17.8062C57.6602 18.2717 58.0394 18.6509 58.505 18.6509C58.9705 18.6509 59.3497 18.2694 59.3497 17.8062V5.79541C59.3497 5.32988 58.9705 4.95064 58.505 4.95064V4.94837ZM54.3856 0.588257C53.92 0.588257 53.5408 0.967496 53.5408 1.43303V26.5945C53.5408 27.06 53.9223 27.4393 54.3856 27.4393C54.8511 27.4393 55.2303 27.06 55.2303 26.5945V1.43303C55.2303 0.967496 54.8511 0.588257 54.3856 0.588257ZM49.4214 12.5604V22.491C49.4214 22.9565 49.8006 23.3358 50.2662 23.3358C50.7317 23.3358 51.1109 22.9543 51.1109 22.491V12.5604C51.1109 12.0949 50.7317 11.7156 50.2662 11.7156C49.8006 11.7156 49.4214 12.0949 49.4214 12.5604ZM37.0655 26.0131V38.0262C37.0655 38.4917 37.4447 38.8732 37.9103 38.8732C38.3758 38.8732 38.755 38.4917 38.755 38.0262V22.5001C38.755 22.0345 38.3758 21.6553 37.9103 21.6553C37.4447 21.6553 37.0655 22.0368 37.0655 22.5001V26.0131ZM32.9484 52.7007C32.9484 53.1662 33.3276 53.5454 33.7931 53.5454C34.2587 53.5454 34.6379 53.1639 34.6379 52.7007V23.4357C34.6379 22.9702 34.2587 22.5909 33.7931 22.5909C33.3276 22.5909 32.9484 22.9702 32.9484 23.4357V52.7007ZM45.3043 17.8425V28.3408C45.3043 28.8063 45.6835 29.1856 46.149 29.1856C46.6146 29.1856 46.9938 28.8041 46.9938 28.3408V17.8425C46.9938 17.377 46.6146 16.9977 46.149 16.9977C45.6835 16.9977 45.3043 17.3792 45.3043 17.8425ZM41.1849 21.678V33.691C41.1849 34.1566 41.5641 34.5381 42.0296 34.5381C42.4952 34.5381 42.8744 34.1566 42.8744 33.691V20.2451C42.8744 19.7796 42.4952 19.4003 42.0296 19.4003C41.5641 19.4003 41.1849 19.7818 41.1849 20.2451V21.678ZM0.844771 4.94837C1.3103 4.94837 1.68954 5.32988 1.68954 5.79314V17.8062C1.68954 18.2717 1.3103 18.6509 0.844771 18.6509C0.379239 18.6509 0 18.2694 0 17.8062V5.79541C0 5.32988 0.379239 4.95064 0.844771 4.95064V4.94837Z" fill="white"></path>
            </svg>
          </div>
        </Link>

        {/* Logo Text - Center positioned */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="200" viewBox="0 0 247 33" fill="none">
            <path d="M49.64 9.90747V12.1162H55.23V24.9868H57.97V12.1162H63.56V9.90747H49.65H49.64ZM80.55 15.1611V24.9959H83.29V9.90747H82.57L74.96 16.9517L67.41 9.90747H66.64V24.9959H69.38V15.1611L74.66 20.1421H75.3L80.56 15.1611H80.55ZM120.64 24.9959V9.90747H117.9V19.8604L106.42 9.90747H105.7V24.9959H108.44V14.8885L119.92 24.9959H120.64ZM140.2 24.9959V9.90747H137.46V19.8604L125.98 9.90747H125.26V24.9959H128V14.8885L139.48 24.9959H140.2ZM40.09 9.90747H32.55L34.43 12.1253H40C42.43 12.1253 43.98 13.1342 43.98 15.1157C43.98 17.0972 42.46 18.0607 40.16 18.0607H38.51L40.35 20.2239L44.42 25.005H47.46V24.6505L43.34 19.8513V19.6967C45.44 18.9423 46.8 17.388 46.8 15.0157C46.8 11.7435 44.25 9.90747 40.08 9.90747H40.09ZM94.36 14.5158H94.53C96.32 18.0879 98.07 21.4964 99.98 25.005H103.11L94.7 9.91656H94.17L85.82 25.005H88.92C90.78 21.5055 92.58 18.0607 94.37 14.5158H94.36ZM25.49 14.5158H25.66C27.45 18.0879 29.2 21.4964 31.11 25.005H34.24L25.83 9.91656H25.3L16.95 25.005H20.05C21.91 21.5055 23.71 18.0607 25.5 14.5158H25.49ZM14.44 24.9959V9.90747H11.7V16.5427H2.74V9.90747H0V24.9959H2.74V18.6606H11.7V24.9959H14.44Z" fill="white"></path>
            <path d="M157.46 0H155.13V24.9958H157.46V0ZM150.5 9.90744H148.17V32.5855H150.5V9.90744Z" fill="white"></path>
            <path d="M239.34 22.0691H246.47V21.0692H240.53V12.816H239.34V22.0691ZM229.29 15.0066L231.46 19.2968L231.54 19.4331H226.91L226.99 19.2968L229.14 15.0066H229.28H229.29ZM229.09 12.816L224.1 22.0691H225.44L226.34 20.4693H232.13L233.03 22.0691H234.39L229.37 12.816H229.1H229.09ZM213.07 12.816V13.8159H216.63V22.0691H217.82V13.8159H221.4V12.816H213.07ZM207.87 22.0691V12.816H206.68V22.0691H207.87ZM200.03 15.9337C200.03 17.4789 198.89 18.1061 197.15 18.1061H194.2V13.8159H197.15C198.88 13.8159 200.03 14.4976 200.03 15.9246V15.9337ZM193.01 12.816V22.0691H194.2V19.1059H197.12C199.63 19.1059 201.24 17.997 201.24 15.8974C201.24 13.7977 199.71 12.816 197.19 12.816H193.02H193.01ZM182.96 15.0066L185.13 19.2968L185.21 19.4331H180.58L180.66 19.2968L182.81 15.0066H182.95H182.96ZM182.76 12.816L177.77 22.0691H179.11L180.01 20.4693H185.8L186.7 22.0691H188.06L183.04 12.816H182.77H182.76ZM173.8 21.0965L173.12 20.2603C173.12 20.2603 172.05 21.2601 170.29 21.2601C167.85 21.2601 166.17 19.5331 166.17 17.4516C166.17 15.3702 167.85 13.625 170.29 13.625C172.05 13.625 173.12 14.6248 173.12 14.6248L173.8 13.7886C173.8 13.7886 172.66 12.5979 170.27 12.5979C167.11 12.5979 164.96 14.7066 164.96 17.4425C164.96 20.1785 167.11 22.269 170.27 22.269C172.66 22.269 173.8 21.0783 173.8 21.0783V21.0965Z" fill="white"></path>
          </svg>
        </Link>

        {/* Desktop Navigation - Right side */}
        <nav className="hidden md:flex items-center gap-6">
          {/* Offerings Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setIsOfferingsOpen(true)}
            onMouseLeave={() => setIsOfferingsOpen(false)}
          >
            <button className="text-white/80 hover:text-white transition-colors text-[15px] font-normal tracking-wide flex items-center gap-1">
              Offerings
              <svg 
                className={`w-3 h-3 transition-transform ${isOfferingsOpen ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isOfferingsOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-[#0a0a1a]/95 backdrop-blur-md rounded-lg shadow-lg py-2">
                <Link
                  href="/offerings/frontier-fund"
                  className="block px-4 py-2 text-white/80 hover:text-white hover:bg-white/5 transition-colors text-sm"
                >
                  Frontier Fund
                </Link>
                <Link
                  href="/offerings/co-invest"
                  className="block px-4 py-2 text-white/80 hover:text-white hover:bg-white/5 transition-colors text-sm"
                >
                  Co-Invest
                </Link>
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/80 hover:text-white transition-colors text-[15px] font-normal tracking-wide"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="bg-[#1FA5FD] text-white px-6 py-2.5 rounded-[4px] text-[15px] font-normal hover:bg-[#3eb5ff] transition-all"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="bg-[#080618]/95 backdrop-blur-md px-6 py-4 flex flex-col gap-4">
          <Link
            href="/offerings"
            className="text-white/80 hover:text-white transition-colors text-sm font-medium py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Offerings
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/80 hover:text-white transition-colors text-sm font-medium py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="bg-[#1FA5FD] text-white px-6 py-2.5 rounded-[4px] text-sm font-medium text-center hover:bg-[#3eb5ff] transition-all mt-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
