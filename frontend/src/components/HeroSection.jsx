import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Shield, Cpu } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative pt-6 pb-12 sm:pt-10 sm:pb-16 overflow-hidden">
      {/* Background ambient lighting blur circles */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Text Column (approx 7 cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5"
          >
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141F30] border border-[#263347] text-xs font-medium text-sky-300">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>AI-Powered Natural Language Processing</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Is It <span className="text-[#2ECC71] drop-shadow-[0_0_20px_rgba(46,204,113,0.35)]">Real</span> or{' '}
              <span className="text-[#FF4757] drop-shadow-[0_0_20px_rgba(255,71,87,0.35)]">Fake</span>?
            </h1>

            {/* Subtitle */}
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-100 tracking-tight">
              Analyze news with the power of NLP
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#AAB5C5] max-w-2xl leading-relaxed">
              Detect misinformation and verify the authenticity of news articles using Machine Learning and Natural Language Processing.
            </p>

            {/* Feature Highlights Pills */}
            <div className="pt-2 flex flex-wrap gap-4 text-xs text-[#AAB5C5]">
              <div className="flex items-center gap-1.5 bg-[#101827] px-3 py-1.5 rounded-lg border border-[#263347]">
                <Cpu className="w-4 h-4 text-purple-400" />
                <span>TF-IDF + Calibrated ML</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#101827] px-3 py-1.5 rounded-lg border border-[#263347]">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Linguistic Stylometry</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#101827] px-3 py-1.5 rounded-lg border border-[#263347]">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span>Explainable Feature Attribution</span>
              </div>
            </div>
          </motion.div>

          {/* Right Visual Graphic Column (approx 5 cols) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="w-full max-w-md sm:max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-[#263347]/80 bg-[#101827] group">
              <img 
                src="/fake-news-hero.svg" 
                alt="Fake News NLP Analysis Illustration" 
                className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

