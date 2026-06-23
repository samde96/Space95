'use client'

import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Showcase', href: '#showcase' },
    { label: 'Contact', href: '#contact' },
    { label: 'FAQs', href: '#faq' },
  ];

  const handleNavLink = (href: string) => {
    setIsOpen(false);

    const element = document.querySelector(href);

    if (element) {
      const offset = 80; // Height of fixed header
      const top =
        element.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="/" className="flex items-center">
            <img
              src="/space95-logo.png"
              alt="Space95"
              className="h-14 w-auto"
            />
          </a>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavLink(link.href)}
                className="px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button 
            onClick={() => handleNavLink('#contact')}
            className="hidden rounded-lg border border-gray-300 bg-[#f97afa] px-6 py-2 font-medium text-gray-700 transition-all duration-300 hover:bg-gray-200 sm:inline-block">
             
              Request Demo
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 transition-colors hover:bg-gray-100 md:hidden"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="h-6 w-6 text-gray-700" />
              ) : (
                <Menu className="h-6 w-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="border-t border-gray-200 bg-white md:hidden">
            <div className="space-y-3 px-4 py-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavLink(link.href)}
                  className="block w-full rounded-lg px-4 py-2 text-left text-gray-600 transition-all hover:bg-gray-50 hover:text-gray-900"
                >
                  {link.label}
                </button>
              ))}

              <button className="w-full rounded-lg bg-gradient-to-r from-pink-400 to-rose-500 px-4 py-2 font-medium text-white transition-all hover:shadow-lg">
                Request Demo
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

