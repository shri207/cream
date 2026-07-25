import React, { useState, useEffect } from 'react';
import { IceCream, ShoppingBag, Calendar, Menu as MenuIcon, X, Sparkles, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/cafeData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenReservation,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Categories', href: '#categories' },
    { name: 'Specials', href: '#specials' },
    { name: 'Menu', href: '#full-menu' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Visit Us', href: '#visit-us' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav py-2 shadow-lg shadow-[#FF5FA2]/10 backdrop-blur-xl'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, '#hero')}
              className="flex items-center gap-3 group"
              id="nav-brand-logo"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#FF5FA2] via-[#FF9F1C] to-[#FFC93C] p-0.5 shadow-md shadow-[#FF5FA2]/30 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-[#FFF8EE] rounded-[14px] flex items-center justify-center">
                  <IceCream className="w-6 h-6 text-[#FF5FA2] group-hover:rotate-12 transition-transform duration-300" />
                </div>
              </div>
              <div>
                <span className="font-fredoka text-xl sm:text-2xl font-bold tracking-tight text-[#1E1E1E] flex items-center gap-1.5">
                  Cream Stop <span className="text-[#FF5FA2]">Cafe</span>
                  <Sparkles className="w-4 h-4 text-[#FFC93C] animate-bounce" />
                </span>
                <p className="text-[10px] font-poppins text-gray-500 font-medium tracking-wider uppercase -mt-0.5">
                  {BRAND.tagline}
                </p>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-white/50 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/60 shadow-xs">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="px-3 py-1.5 text-xs xl:text-sm font-poppins font-medium text-gray-700 hover:text-[#FF5FA2] hover:bg-[#FF5FA2]/10 rounded-full transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Phone quick link */}
              <a
                href={`tel:${BRAND.phone}`}
                className="hidden sm:flex items-center gap-1.5 text-xs font-poppins font-semibold text-gray-700 hover:text-[#FF5FA2] bg-white/70 hover:bg-white px-3 py-2 rounded-full border border-white/80 shadow-xs transition-all"
                title="Call Cafe"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF5FA2]" />
                <span className="hidden xl:inline">{BRAND.phone}</span>
              </a>

              {/* Cart Drawer Trigger */}
              <button
                onClick={onOpenCart}
                className="relative p-2.5 rounded-2xl bg-white/80 hover:bg-white border border-white/80 shadow-xs hover:shadow-md transition-all text-gray-800 hover:text-[#FF5FA2] cursor-pointer"
                id="btn-nav-cart"
                aria-label="View Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#FF5FA2] text-white font-outfit text-xs font-bold rounded-full flex items-center justify-center shadow-md animate-pulse">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Reserve Table Button */}
              <button
                onClick={onOpenReservation}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#FF5FA2] to-[#FF2E7E] text-white font-poppins text-xs sm:text-sm font-semibold shadow-md shadow-[#FF5FA2]/30 hover:shadow-lg hover:shadow-[#FF5FA2]/40 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                id="btn-nav-reserve"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Table</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-2xl bg-white/80 border border-white/80 shadow-xs text-gray-800 cursor-pointer"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Slide panel */}
          <div className="fixed top-20 right-4 left-4 max-h-[80vh] overflow-y-auto glass-card rounded-3xl p-6 shadow-2xl border border-white/80 animate-in fade-in slide-in-from-top-5 duration-200">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="px-4 py-3 rounded-2xl text-gray-800 font-poppins font-medium hover:bg-[#FF5FA2]/15 hover:text-[#FF5FA2] transition-all flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-[#FF5FA2] opacity-0 hover:opacity-100">→</span>
                </a>
              ))}

              <hr className="my-2 border-pink-100" />

              <div className="flex flex-col gap-3 pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenReservation();
                  }}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#FF5FA2] to-[#FF2E7E] text-white font-poppins font-semibold text-center shadow-md flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reserve Your Table</span>
                </button>

                <a
                  href={BRAND.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-2xl bg-white text-gray-800 font-poppins text-xs font-medium text-center border border-gray-200 flex items-center justify-center gap-2"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#FF9F1C]" />
                  <span>Pedda Bashirabad, Alwal, Hyderabad</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
