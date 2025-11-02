"use client";

import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { programsCardsData } from './data';

export default function ProgramsCardsSection() {
  return (
    <section id='programs' className="py-20 bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block">
            <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
              OUR PROGRAMS
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Elevate your mind, body, and<br />spirit here
          </h2>
          
          {/* Decorative Wave Line */}
          <div className="flex justify-center pt-2">
            <svg width="100" height="20" viewBox="0 0 100 20" fill="none" className="text-orange-500">
              <path 
                d="M0 10 Q 12.5 0, 25 10 T 50 10 T 75 10 T 100 10" 
                stroke="currentColor" 
                strokeWidth="3" 
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="space-y-12">
          {programsCardsData.map((program, index) => (
            <div
              key={program.id}
              className={`group grid lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 0 ? '' : 'lg:grid-flow-dense'
              }`}
            >
              {/* Image Side */}
              <div className={`relative ${index % 2 === 0 ? 'lg:col-start-1' : 'lg:col-start-2'}`}>
                {/* Number Badge */}
                <div className="absolute -top-6 -left-6 z-10 w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-xl">{program.number}</span>
                </div>

                {/* Image Container */}
                <div className="relative overflow-hidden rounded-3xl shadow-2xl group-hover:shadow-orange-500/20 transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
                  <div className="relative h-80 w-full">
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  
                  {/* Decorative Corner */}
                  <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-white/50 rounded-tr-2xl z-20"></div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-white/50 rounded-bl-2xl z-20"></div>
                </div>
              </div>

              {/* Content Side */}
              <div className={`space-y-6 ${index % 2 === 0 ? 'lg:col-start-2' : 'lg:col-start-1'}`}>
                <h3 className="text-3xl md:text-4xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors duration-300">
                  {program.title}
                </h3>
                
                <p className="text-slate-600 text-lg leading-relaxed">
                  {program.description}
                </p>

                <button className="group/btn inline-flex items-center space-x-2 text-orange-500 font-bold text-sm uppercase tracking-wider hover:text-orange-600 transition-colors">
                  <span>LEARN MORE</span>
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 text-center">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-orange-500/50 hover:scale-105">
            View All Programs
          </button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-10 w-20 h-20 border-4 border-orange-300/30 rounded-full animate-pulse"></div>
      <div className="absolute top-20 right-20 w-16 h-16 border-4 border-rose-300/30 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
    </section>
  );
}