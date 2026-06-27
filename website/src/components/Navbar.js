'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';

const links = [
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/join', label: 'Join Our Team' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-sm border-b border-gray-100' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-navy rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-gold font-extrabold text-sm tracking-tight">AF</span>
            </div>
            <span className="font-bold text-navy text-base leading-tight">
              Appreciation<span className="text-gold"> Financial</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-600 hover:text-navy font-medium text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+18005550100"
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-navy transition-colors"
            >
              <Phone size={13} />
              <span>1-800-555-0100</span>
            </a>
            <Link
              href="/join"
              className="bg-gold hover:brightness-110 text-white font-semibold px-5 py-2.5 rounded-lg transition-all text-sm shadow-sm"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-navy p-1"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center py-3 text-gray-700 hover:text-navy font-medium border-b border-gray-50 text-sm"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 pb-2 space-y-3">
            <a
              href="tel:+18005550100"
              className="flex items-center gap-2 text-sm text-gray-500"
            >
              <Phone size={13} /> 1-800-555-0100
            </a>
            <Link
              href="/join"
              className="block bg-gold text-white font-semibold px-4 py-3 rounded-lg text-center text-sm"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
