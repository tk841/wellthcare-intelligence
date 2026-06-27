import Link from 'next/link';
import { Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-gold rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-navy font-extrabold text-sm tracking-tight">AF</span>
              </div>
              <span className="font-bold text-lg">
                Appreciation<span className="text-gold"> Financial</span>
              </span>
            </div>
            <p className="text-white/60 max-w-sm leading-relaxed text-sm">
              Helping families build wealth, protect their futures, and create lasting legacies through financial education and proven insurance solutions.
            </p>
            <div className="mt-6 space-y-2">
              <a
                href="tel:+18005550100"
                className="flex items-center gap-2 text-white/60 hover:text-gold transition-colors text-sm"
              >
                <Phone size={13} /> 1-800-555-0100
              </a>
              <a
                href="mailto:info@appreciationfinancial.com"
                className="flex items-center gap-2 text-white/60 hover:text-gold transition-colors text-sm"
              >
                <Mail size={13} /> info@appreciationfinancial.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gold text-sm mb-4 uppercase tracking-wider">
              Company
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/services', label: 'Services' },
                { href: '/join', label: 'Join Our Team' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-gold text-sm mb-4 uppercase tracking-wider">
              Products
            </h3>
            <ul className="space-y-2.5">
              {[
                'Life Insurance',
                'Indexed Annuities',
                'Medicare Solutions',
                'Financial Planning',
                'Agent Training',
              ].map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-white/60 hover:text-gold transition-colors text-sm"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-white/40 text-xs">
            © 2026 Appreciation Financial. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">Licensed Insurance Professionals</p>
        </div>
      </div>
    </footer>
  );
}
