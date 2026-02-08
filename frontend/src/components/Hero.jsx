import React from 'react';
import { ArrowDown } from 'lucide-react';
import { Button } from './ui/button';
import { mosqueInfo } from '../mockData';

export const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1564769610869-7e1d8c61a7c9?w=1600&q=80"
          alt="Masjid"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/80 via-emerald-800/70 to-emerald-900/90"></div>
      </div>

      {/* Decorative Islamic Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, #D4AF37 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom duration-700">
          {/* Arabic Calligraphy Style Decoration */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-amber-500/20 backdrop-blur-sm border-2 border-amber-400 flex items-center justify-center">
              <span className="text-5xl text-amber-300">☪</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            {mosqueInfo.name}
          </h1>

          {/* Divider */}
          <div className="flex items-center justify-center space-x-4">
            <div className="h-0.5 w-16 bg-gradient-to-r from-transparent to-amber-400"></div>
            <div className="w-3 h-3 rotate-45 bg-amber-400"></div>
            <div className="h-0.5 w-16 bg-gradient-to-l from-transparent to-amber-400"></div>
          </div>

          {/* Tagline */}
          <p className="text-2xl md:text-3xl text-amber-100 font-semibold">
            {mosqueInfo.tagline}
          </p>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            {mosqueInfo.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button 
              size="lg"
              onClick={() => scrollToSection('profile')}
              className="bg-white text-emerald-800 hover:bg-amber-50 hover:scale-105 shadow-2xl text-lg px-8 py-6 transition-all duration-300"
            >
              Tentang Kami
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('donation')}
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-emerald-800 hover:scale-105 shadow-2xl text-lg px-8 py-6 transition-all duration-300"
            >
              Berdonasi
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="pt-12 animate-bounce">
            <button 
              onClick={() => scrollToSection('profile')}
              className="text-white/80 hover:text-white transition-colors"
            >
              <ArrowDown size={32} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
};
