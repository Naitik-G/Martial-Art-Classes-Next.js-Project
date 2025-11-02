"use client"

import { useState } from 'react';
import { Menu, X, Play, ArrowRight, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import Image from 'next/image';

export default function MartivoHomepage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div id='home' className="min-h-screen bg-slate-900 text-white">
   
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/50">
          <Image 
            src="/banner.jpg" 
            alt="Banner background"
            fill
            className="object-cover opacity-30"
            priority
            quality={100}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-orange-500">Empowering Mind, Body</span>
                <br />
                <span className="text-white">And Spirit Through</span>
                <br />
                <span className="text-white">Martial Arts</span>
              </h1>
            </div>

            <p className="text-gray-300 text-lg md:text-xl max-w-2xl leading-relaxed">
              Join our expert instructors and transform your life with professional martial arts training. Suitable for all ages and skill levels, our programs focus on discipline, strength, and personal growth.
            </p>

            <div className="flex items-center space-x-4">
              <button className="group bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-orange-500/50">
                <span>Explore More</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center space-x-6 pt-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Youtube size={24} />
              </a>
            </div>
          </div>

          {/* Right Content - Video/Image Section */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              {/* Decorative Circle */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full -translate-y-1/3 translate-x-1/3 opacity-80 blur-3xl"></div>
              
              {/* Main Image */}
              <div className="relative aspect-[4/5] bg-gradient-to-br from-slate-800 to-slate-900">
                <Image 
                  src="/front.jpg" 
                  alt="Martial Artist"
                  fill
                  className="object-cover"
                />
                
                {/* Decorative Elements */}
                <div className="absolute bottom-8 left-8">
                  <svg className="w-24 h-24 text-white opacity-60" viewBox="0 0 100 100" fill="currentColor">
                    <path d="M10,50 Q30,20 50,50 T90,50" stroke="currentColor" strokeWidth="3" fill="none"/>
                    <path d="M20,70 Q40,40 60,70 T100,70" stroke="currentColor" strokeWidth="3" fill="none"/>
                  </svg>
                </div>

                <div className="absolute top-8 right-8">
                  <svg className="w-16 h-16 text-orange-500 opacity-80" viewBox="0 0 100 100" fill="currentColor">
                    <circle cx="20" cy="20" r="3"/>
                    <circle cx="50" cy="15" r="3"/>
                    <circle cx="80" cy="25" r="3"/>
                    <circle cx="30" cy="50" r="3"/>
                    <circle cx="70" cy="55" r="3"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-8 bg-white text-slate-900 p-6 rounded-2xl shadow-2xl max-w-xs hidden lg:block">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                    <path d="M12 2L4 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-8-5z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-2xl">500+</p>
                  <p className="text-gray-600 text-sm">Active Students</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Navigation Arrows */}
        <button className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-orange-500 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors group hidden lg:flex">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-orange-500 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors group hidden lg:flex">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </section>

    
    </div>
  );
}