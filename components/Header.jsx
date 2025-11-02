"use client";

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, siteConfig } from './data';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 ${siteConfig.logo.bgColor} rounded-full flex items-center justify-center`}>
              <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
                <path d="M12 2L4 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-8-5z"/>
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-wide text-white">
              {siteConfig.name}
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`font-medium transition-colors ${
                  link.active
                    ? 'text-white'
                    : 'text-gray-300 hover:text-orange-500'
                } ${link.hasDropdown ? 'flex items-center' : ''}`}
              >
                {link.name}
                {link.hasDropdown && (
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`block transition-colors ${
                  link.active
                    ? 'text-white'
                    : 'text-gray-300 hover:text-orange-500'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}