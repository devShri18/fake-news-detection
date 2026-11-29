import React from 'react';
import { Brain, ShieldCheck, Heart, Github, Code2, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#263347] bg-[#0A101D] text-[#AAB5C5] text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/30">
                <Brain className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">Fake News Detector</span>
            </div>
            <p className="text-xs sm:text-sm text-[#AAB5C5] leading-relaxed max-w-md">
              A comprehensive Natural Language Processing and Machine Learning system for automated news veracity estimation, feature attribution, and linguistic pattern analysis.
            </p>
            <div className="pt-2 text-xs text-[#64748B]">
              B.Tech Computer Science &amp; Engineering AI/ML Final Year Capstone Project
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Quick Links</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Detection Dashboard</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About the Project</Link></li>
              <li><Link to="/how-it-works" className="hover:text-white transition-colors">NLP &amp; ML Architecture</Link></li>
              <li><Link to="/examples" className="hover:text-white transition-colors">Benchmark Examples</Link></li>
              <li><Link to="/model-performance" className="hover:text-white transition-colors">Evaluation Metrics</Link></li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Engine &amp; Technologies</h4>
            <div className="flex flex-wrap gap-1.5 text-xs">
              <span className="px-2.5 py-1 rounded bg-[#141F30] border border-[#263347] text-sky-300">FastAPI</span>
              <span className="px-2.5 py-1 rounded bg-[#141F30] border border-[#263347] text-indigo-300">React + Vite</span>
              <span className="px-2.5 py-1 rounded bg-[#141F30] border border-[#263347] text-teal-300">Tailwind CSS</span>
              <span className="px-2.5 py-1 rounded bg-[#141F30] border border-[#263347] text-emerald-300">Scikit-Learn</span>
              <span className="px-2.5 py-1 rounded bg-[#141F30] border border-[#263347] text-amber-300">TF-IDF Vectorizer</span>
              <span className="px-2.5 py-1 rounded bg-[#141F30] border border-[#263347] text-rose-300">Logistic Regression</span>
              <span className="px-2.5 py-1 rounded bg-[#141F30] border border-[#263347] text-purple-300">SQLite + SQLAlchemy</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#1C2638] flex flex-col sm:flex-row items-center justify-between text-xs text-[#64748B] gap-4">
          <p>© {new Date().getFullYear()} Fake News Detection System. Built for academic research and evaluation.</p>
          <p className="text-center sm:text-right">
            Notice: Predictions are statistical linguistic estimates and do not replace investigative fact-checking.
          </p>
        </div>
      </div>
    </footer>
  );
}

