import React from 'react';
import { 
  ShieldAlert, 
  Brain, 
  FileText, 
  Cpu, 
  CheckCircle, 
  AlertTriangle, 
  Layers, 
  BookOpen, 
  Scale,
  Sparkles
} from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Page Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Academic &amp; Technical Overview</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          About the Fake News Detection System
        </h1>
        <p className="text-base sm:text-lg text-[#AAB5C5] max-w-2xl mx-auto">
          An end-to-end NLP and Machine Learning research application engineered for detecting misinformation, understanding deceptive linguistic patterns, and promoting digital media literacy.
        </p>
      </div>

      {/* Grid: 3 Concept Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-[#101827] border border-[#263347] rounded-2xl p-6 space-y-3">
          <div className="p-3 w-fit rounded-xl bg-rose-500/10 border border-rose-500/20 text-[#FF4757]">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">The Misinformation Problem</h3>
          <p className="text-xs sm:text-sm text-[#AAB5C5] leading-relaxed">
            In modern digital ecosystems, fake news spreads significantly faster than verified reporting. Fabricated headlines amplify polarization, manipulate public elections, and propagate dangerous healthcare falsehoods.
          </p>
        </div>

        <div className="bg-[#101827] border border-[#263347] rounded-2xl p-6 space-y-3">
          <div className="p-3 w-fit rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
            <Brain className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Natural Language Processing</h3>
          <p className="text-xs sm:text-sm text-[#AAB5C5] leading-relaxed">
            NLP enables computational analysis of syntax, semantics, and rhetoric. Rather than relying on static keyword blacklists, our pipeline measures lexical density, emotional framing, and stylistic markers across document bodies.
          </p>
        </div>

        <div className="bg-[#101827] border border-[#263347] rounded-2xl p-6 space-y-3">
          <div className="p-3 w-fit rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Machine Learning Classification</h3>
          <p className="text-xs sm:text-sm text-[#AAB5C5] leading-relaxed">
            Supervised machine learning algorithms learn high-dimensional decision boundaries between legitimate news reporting (e.g. Reuters style) and fabricated hoaxes using TF-IDF n-gram vectors.
          </p>
        </div>

      </div>

      {/* Deep Dive: How the Core Technology Operates */}
      <div className="bg-[#101827] border border-[#263347] rounded-2xl p-8 space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <Layers className="w-6 h-6 text-sky-400" />
          <span>Core Mathematical Foundations</span>
        </h2>

        <div className="space-y-4 text-sm text-[#AAB5C5] leading-relaxed">
          <p>
            The system transforms raw unstructured English news into numeric vector representations using <strong className="text-white">TF-IDF (Term Frequency-Inverse Document Frequency)</strong> with sublinear term-frequency scaling and unigram/bigram token extraction.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#080D18] border border-[#263347] space-y-2">
              <h4 className="font-semibold text-white text-base">1. Logistic Regression Classifier</h4>
              <p className="text-xs text-[#AAB5C5]">
                A linear classification model that models the posterior log-odds of a news document belonging to the FAKE class. Feature weights provide transparent interpretability by surfacing which exact terms push the prediction.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080D18] border border-[#263347] space-y-2">
              <h4 className="font-semibold text-white text-base">2. Passive-Aggressive Classifier (PAC)</h4>
              <p className="text-xs text-[#AAB5C5]">
                An online margin-based algorithm well-suited for high-dimensional sparse text classification. We calibrate its raw decision boundary using Platt sigmoid scaling to output mathematically sound probability estimates.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Limitations & Responsible AI */}
      <div className="bg-[#181114] border border-[#FF4757]/30 rounded-2xl p-8 space-y-4">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-6 h-6 text-[#FF4757]" />
          <h2 className="text-xl font-bold text-white">System Limitations &amp; Ethical AI Notice</h2>
        </div>
        <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 list-disc list-inside leading-relaxed">
          <li><strong>Domain &amp; Temporal Shift:</strong> Machine learning models are bounded by their training distribution. Emerging events, novel political figures, and evolving slang may alter prediction fidelity.</li>
          <li><strong>Linguistic Stylometry vs Truth:</strong> A well-written lie composed in formal journalistic grammar may evade classification, while honest colloquial commentary might register stylistic anomaly.</li>
          <li><strong>Short Headlines:</strong> Inputs shorter than 20 words lack sufficient lexical context for high-confidence predictions.</li>
          <li><strong>Satire &amp; Parody:</strong> Irony and satire frequently mimic fake news patterns and require human contextual judgment.</li>
          <li><strong>No Substitute for Verification:</strong> This application is a decision-support and educational tool. Crucial facts must always be cross-referenced with primary investigative sources.</li>
        </ul>
      </div>

    </div>
  );
}

