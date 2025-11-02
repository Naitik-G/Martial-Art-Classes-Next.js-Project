"use client";

import { useState } from "react";
import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import { programsData } from "./data";

export default function ProgramsSection() {
  const [activeProgram, setActiveProgram] = useState(3);

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-amber-50 to-orange-50 relative overflow-hidden">
      {/* Decorative Stars */}
      <div className="absolute top-10 left-10 text-orange-500 animate-pulse">
        <Star size={32} fill="currentColor" />
      </div>
      <div
        className="absolute bottom-20 right-20 text-orange-400 animate-pulse"
        style={{ animationDelay: "1s" }}
      >
        <Star size={24} fill="currentColor" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Side - Images */}
          <div className="relative">
            <div className="flex items-center justify-center space-x-6">
              {/* Left Image */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full opacity-30 group-hover:opacity-50 blur-lg transition-opacity"></div>
                <div className="relative w-48 h-72 bg-white rounded-full overflow-hidden shadow-2xl border-4 border-white transform -rotate-6 group-hover:rotate-0 transition-transform duration-500">
                  <Image
                    src="/banner.jpg"
                    alt="Banner background"
                    fill
                    priority
                    quality={100}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Right Image */}
              <div className="relative group mt-12">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full opacity-30 group-hover:opacity-50 blur-lg transition-opacity"></div>
                <div className="relative w-48 h-72 bg-white rounded-full overflow-hidden shadow-2xl border-4 border-white transform rotate-6 group-hover:rotate-0 transition-transform duration-500">
                  <Image
                    src="/gloves.jpg"
                    alt="Martial Artist meditating"
                    fill
                    priority
                    quality={100}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
              <Star size={48} className="text-orange-400" fill="currentColor" />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <div className="flex items-center space-x-2 bg-orange-100 px-4 py-2 rounded-full">
                <Star
                  size={16}
                  className="text-orange-500"
                  fill="currentColor"
                />
                <span className="text-orange-600 font-semibold text-sm uppercase tracking-wide">
                  About Us
                </span>
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              Bodies Strengthening & Balancing Minds
            </h2>

            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam
                elementum magna tortor, convallis dictum. Praesent commodo
                turpis at nunc felis facilisis. Suspendisse potenti. Aenean
                vitae arcu at imperdiet ullamcorper.
              </p>
              <p>
                Donec bibendum risus sit eu hendrerit. Praesent faucibus
                facilisis elit lacus accumsan lorem. Praesit in turpis ligula.
                Aliquam eget consectetur nisl. Praesent vel lorem eu ipsum
                efficitur suscipit. Fusce vel nisl eget.
              </p>
            </div>

            <button className="group bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-orange-500/50">
              <span>Learn More</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {programsData.map((program, index) => {
            const Icon = program.icon;
            const isActive = activeProgram === program.id;

            return (
              <div
                key={program.id}
                onClick={() => setActiveProgram(program.id)}
                className={`cursor-pointer group p-6 rounded-2xl transition-all duration-300 ${
                  isActive
                    ? "bg-white shadow-xl border-2 border-orange-400 scale-105"
                    : "bg-white/60 border-2 border-transparent hover:bg-white hover:shadow-lg hover:border-orange-200"
                }`}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? "bg-orange-500 text-white"
                        : "bg-orange-100 text-orange-500 group-hover:bg-orange-500 group-hover:text-white"
                    }`}
                  >
                    <Icon size={28} />
                  </div>

                  <div className="space-y-2">
                    <h3
                      className={`font-bold transition-colors ${
                        isActive
                          ? "text-orange-600"
                          : "text-slate-900 group-hover:text-orange-600"
                      }`}
                    >
                      {program.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {program.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center items-center space-x-2 mt-8">
          {programsData.map((program) => (
            <button
              key={program.id}
              onClick={() => setActiveProgram(program.id)}
              className={`transition-all duration-300 rounded-full ${
                activeProgram === program.id
                  ? "w-8 h-2 bg-orange-500"
                  : "w-2 h-2 bg-orange-200 hover:bg-orange-300"
              }`}
              aria-label={`Go to slide ${program.id}`}
            />
          ))}
        </div>
      </div>

      {/* Background Decorative Pattern */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
    </section>
  );
}