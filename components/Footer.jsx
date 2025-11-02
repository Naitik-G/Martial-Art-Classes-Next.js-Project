"use client"

import { useState } from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (email) {
      console.log('Subscribing email:', email);
      setEmail('');
    }
  };

  return (
    <footer id='contact' className="bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
               <Image
                                 src="/logo.svg"
                                 width={500}
                                 height={500}
                               alt="Picture of the author"
                               className='border rounded-full bg-white'
                               />
              </div>
              <span className="text-2xl font-bold tracking-wide">DragonDojo</span>
            </div>

            <p className="text-gray-400 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam venenatis imperdiet 
              tisr sodales vulputate.
            </p>

            <div>
              <h4 className="font-semibold mb-4 text-lg">Connect with us</h4>
              <div className="flex space-x-3">
                <a 
                  href="#" 
                  className="w-10 h-10 bg-slate-800 hover:bg-orange-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-slate-800 hover:bg-orange-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label="Twitter"
                >
                  <Twitter size={18} />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-slate-800 hover:bg-orange-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-slate-800 hover:bg-orange-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label="YouTube"
                >
                  <Youtube size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* About Martivo */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold relative inline-block">
              ABOUT MARTIVO
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-orange-500"></span>
            </h3>
            
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-400 hover:text-orange-500 transition-colors duration-300 inline-flex items-center group">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  About Us
                </a>
              </li>
              <li>
                <a href="#privacy" className="text-gray-400 hover:text-orange-500 transition-colors duration-300 inline-flex items-center group">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-gray-400 hover:text-orange-500 transition-colors duration-300 inline-flex items-center group">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#support" className="text-gray-400 hover:text-orange-500 transition-colors duration-300 inline-flex items-center group">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Support
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-orange-500 transition-colors duration-300 inline-flex items-center group">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Contact */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold relative inline-block">
              QUICK CONTACT
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-orange-500"></span>
            </h3>
            
            <ul className="space-y-4">
              <li>
                <a href="#location" className="flex items-start space-x-3 text-gray-400 hover:text-orange-500 transition-colors duration-300 group">
                  <div className="w-10 h-10 bg-slate-800 group-hover:bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0 transition-colors">
                    <MapPin size={18} className="text-orange-500" />
                  </div>
                  <span className="leading-relaxed pt-1.5">
                    3000 Las Vegas Blvd S, Las Vegas, NV
                  </span>
                </a>
              </li>
              <li>
                <a href="tel:+98565454644" className="flex items-start space-x-3 text-gray-400 hover:text-orange-500 transition-colors duration-300 group">
                  <div className="w-10 h-10 bg-slate-800 group-hover:bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0 transition-colors">
                    <Phone size={18} className="text-orange-500" />
                  </div>
                  <span className="leading-relaxed pt-1.5">
                    +9856 55 45 44
                  </span>
                </a>
              </li>
              <li>
                <a href="mailto:support@example.com" className="flex items-start space-x-3 text-gray-400 hover:text-orange-500 transition-colors duration-300 group">
                  <div className="w-10 h-10 bg-slate-800 group-hover:bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0 transition-colors">
                    <Mail size={18} className="text-orange-500" />
                  </div>
                  <span className="leading-relaxed pt-1.5">
                    support@example.com
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold relative inline-block">
              SUBSCRIBE TO NEWSLETTER
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-orange-500"></span>
            </h3>
            
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Email Address"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              
              <button
                onClick={handleSubscribe}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/50"
              >
                Subscribe Now
              </button>
            </div>

            <p className="text-gray-500 text-sm leading-relaxed">
              Get the latest updates and news about martial arts training, events, and special offers.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              Copyright © 2025 Indian Dev All Right Reserved.
            </p>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <a href="#privacy" className="hover:text-orange-500 transition-colors">
                Privacy Policy
              </a>
              <span className="text-slate-700">|</span>
              <a href="#terms" className="hover:text-orange-500 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Wave Pattern */}
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 opacity-5">
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="2" className="text-orange-500"/>
          <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="2" className="text-orange-500"/>
          <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="2" className="text-orange-500"/>
        </svg>
      </div>
    </footer>
  );
}