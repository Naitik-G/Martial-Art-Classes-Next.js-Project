"use client";

import { Calendar, User, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { statsData, newsData } from './data';

export default function StatsNewsSection() {
  return (
    <div id='blog' className="bg-gradient-to-b from-white to-orange-50/30">
      {/* Statistics Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {statsData.map((stat) => (
              <div
                key={stat.id}
                className="group bg-white rounded-2xl p-8 text-center border-2 border-gray-100 hover:border-orange-500 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 cursor-pointer"
              >
                <div className="space-y-3">
                  <h3 className="text-4xl md:text-5xl font-bold text-orange-500 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </h3>
                  <p className="text-slate-700 font-medium text-sm md:text-base">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News/Blog Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <div className="inline-block">
              <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
                LATEST NEWS
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Read our latest news & articles<br />
              about martial arts
            </h2>
            
            {/* Decorative Wave Line */}
            <div className="flex justify-center pt-2">
              <svg width="120" height="20" viewBox="0 0 120 20" fill="none" className="text-orange-500">
                <path 
                  d="M0 10 Q 15 0, 30 10 T 60 10 T 90 10 T 120 10" 
                  stroke="currentColor" 
                  strokeWidth="3" 
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* News Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {newsData.map((article, index) => (
              <div
                key={article.id}
                className="group cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-white rounded-3xl overflow-hidden border-2 border-gray-100 hover:border-orange-500 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10">
                  {/* Image */}
                  <div className="relative overflow-hidden aspect-video">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Date Badge */}
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center space-x-2 shadow-lg">
                      <Calendar className="w-4 h-4 text-orange-500" />
                      <span className="text-sm font-semibold text-slate-700">{article.date}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    {/* Meta Info */}
                    <div className="flex items-center space-x-4 text-sm text-slate-500">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-orange-500" />
                        <span>{article.author}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-2">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-slate-600 line-clamp-2">
                      {article.excerpt}
                    </p>

                    {/* Read More Link */}
                    <button className="group/btn inline-flex items-center space-x-2 text-orange-500 hover:text-orange-600 font-bold text-sm uppercase tracking-wider transition-colors">
                      <span>READ MORE</span>
                      <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <button className="group bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-orange-500/50 inline-flex items-center space-x-2">
              <span>View All Articles</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-200/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-orange-200/10 rounded-full blur-3xl pointer-events-none"></div>
      </section>

      {/* Decorative Dots Pattern */}
      <div className="absolute top-40 left-10 grid grid-cols-3 gap-2 opacity-10">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-orange-500 rounded-full"></div>
        ))}
      </div>
    </div>
  );
}