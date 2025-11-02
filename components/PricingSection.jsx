"use client";

import { Check, ArrowRight, Minus } from 'lucide-react';
import { pricingData, trustIndicators } from './data';

export default function PricingSection() {
  return (
    <section id='pricing' className="py-20 bg-gradient-to-b from-white to-orange-50/30 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-200/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block">
            <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
              PRICING PLANS
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Best Plan for Your<br />
            Martial Arts Programs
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

        {/* Pricing Cards */}
        <div className="space-y-6">
          {pricingData.map((plan) => (
            <div
              key={plan.id}
              className={`group relative rounded-3xl transition-all duration-300 ${
                plan.featured
                  ? 'bg-white border-2 border-orange-500 shadow-2xl shadow-orange-500/20 scale-[1.02]'
                  : 'bg-white border-2 border-gray-200 hover:border-orange-300 hover:shadow-xl'
              }`}
            >
              {/* Featured Badge */}
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                  MOST POPULAR
                </div>
              )}

              <div className="p-8 md:p-10">
                <div className="grid md:grid-cols-12 gap-8 items-center">
                  {/* Plan Name */}
                  <div className="md:col-span-2">
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
                      {plan.name}
                    </h3>
                  </div>

                  {/* Features Grid */}
                  <div className="md:col-span-8">
                    <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                      {plan.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center space-x-3"
                        >
                          <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                            feature.included
                              ? 'bg-orange-500'
                              : 'bg-orange-200'
                          }`}>
                            {feature.included ? (
                              <Check className="w-4 h-4 text-white" strokeWidth={3} />
                            ) : (
                              <Minus className="w-4 h-4 text-orange-400" strokeWidth={3} />
                            )}
                          </div>
                          <span className={`text-sm md:text-base ${
                            feature.included
                              ? 'text-slate-700 font-medium'
                              : 'text-slate-400'
                          }`}>
                            {feature.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="md:col-span-2 flex flex-col items-center md:items-end space-y-4">
                    <div className="text-center md:text-right">
                      <div className="flex items-baseline justify-center md:justify-end space-x-1">
                        <span className="text-4xl md:text-5xl font-bold text-slate-900">
                          ${plan.price}
                        </span>
                        <span className="text-slate-500 text-sm">/ month</span>
                      </div>
                    </div>

                    <button className={`group/btn flex items-center space-x-2 px-8 py-4 rounded-full font-semibold transition-all duration-300 ${
                      plan.featured
                        ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-lg hover:shadow-orange-500/50'
                        : 'bg-orange-500 text-white hover:bg-orange-600 shadow-md hover:shadow-lg'
                    }`}>
                      <span>Choose Plan</span>
                      <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Highlight Line for Featured */}
              {plan.featured && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-400 rounded-b-3xl"></div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center space-y-4">
          <p className="text-gray-900 text-lg">
            Not sure which plan is right for you? <a href="#contact" className="text-orange-500 hover:text-orange-600 font-semibold underline">Contact us</a> for personalized guidance.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-900">
            {trustIndicators.map((indicator, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-green-500" />
                <span>{indicator.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Dots */}
      <div className="absolute top-20 left-10 grid grid-cols-3 gap-2 opacity-20">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-orange-500 rounded-full"></div>
        ))}
      </div>
      <div className="absolute bottom-20 right-10 grid grid-cols-3 gap-2 opacity-20">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-orange-500 rounded-full"></div>
        ))}
      </div>
    </section>
  );
}