import React from 'react';
import { 
  FileText, 
  Scissors, 
  Hash, 
  Cpu, 
  CheckCircle, 
  ArrowDown, 
  ArrowRight,
  Database,
  Globe,
  Sliders,
  ShieldCheck
} from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Enter News Text or Document',
      icon: FileText,
      color: 'text-sky-400',
      bgColor: 'bg-sky-500/10 border-sky-500/30',
      desc: 'Users provide article content via direct text input, text-based PDF/TXT file upload, or safe public article URL fetching protected by SSRF filtering.',
      details: ['Max 5,000 characters', 'Text extraction from PDF/HTML', 'Input validation & sanitization']
    },
    {
      step: '02',
      title: 'Standardized Text Preprocessing',
      icon: Scissors,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10 border-purple-500/30',
      desc: 'The identical preprocessing pipeline cleans both training and inference data to guarantee reproducible representations without data drift.',
      details: ['Lowercasing & HTML strip', 'Punctuation & URL cleaning', 'Stopword removal preserving negations']
    },
    {
      step: '03',
      title: 'TF-IDF Feature Extraction',
      icon: Hash,
      color: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10 border-indigo-500/30',
      desc: 'Text is transformed into high-dimensional numerical vectors using sublinear Term Frequency-Inverse Document Frequency across unigrams and bigrams.',
      details: ['Sublinear TF scaling', 'Unigram & Bigram tokens', '8,000 key lexical dimensions']
    },
    {
      step: '04',
      title: 'Machine Learning Classification',
      icon: Cpu,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10 border-amber-500/30',
      desc: 'The feature vector is evaluated by the trained classifier (Logistic Regression or Calibrated Passive Aggressive Classifier) to compute class log-odds.',
      details: ['Platt probability calibration', 'Cross-validated hyper-parameters', 'Feature weight extraction']
    },
    {
      step: '05',
      title: 'Prediction Result & Attribution',
      icon: ShieldCheck,
      color: 'text-[#2ECC71]',
      bgColor: 'bg-emerald-500/10 border-emerald-500/30',
      desc: 'The system renders the veracity classification, calibrated confidence percentage, descriptive stylometric stats, and feature contribution insights.',
      details: ['Real vs Fake verdict', 'Calibrated confidence score', 'Explainable top tokens']
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      
      {/* Page Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-semibold">
          <Sliders className="w-3.5 h-3.5" />
          <span>Pipeline &amp; Architecture</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          How the Detection Engine Works
        </h1>
        <p className="text-base sm:text-lg text-[#AAB5C5] max-w-2xl mx-auto">
          Explore the step-by-step end-to-end data pipeline from raw textual input to mathematical feature extraction and machine learning classification.
        </p>
      </div>

      {/* Visual Step-by-Step Flow */}
      <div className="space-y-6">
        {steps.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={item.step} className="relative">
              <div className="bg-[#101827] border border-[#263347] rounded-2xl p-6 sm:p-7 shadow-lg flex flex-col md:flex-row items-start md:items-center gap-6 hover:border-sky-500/40 transition-all">
                
                {/* Step Badge & Icon */}
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-2xl sm:text-3xl font-black text-[#263347] font-mono">
                    {item.step}
                  </span>
                  <div className={`p-3 rounded-2xl border ${item.bgColor}`}>
                    <Icon className={`w-7 h-7 ${item.color}`} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2">
                  <h3 className="text-lg font-bold text-white tracking-tight">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#AAB5C5] leading-relaxed">{item.desc}</p>
                  
                  {/* Pills */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.details.map((detail, idx) => (
                      <span key={idx} className="text-[11px] bg-[#080D18] border border-[#263347] text-slate-300 px-2.5 py-0.5 rounded-md">
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Arrow Connector between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-3 text-[#263347]">
                  <ArrowDown className="w-5 h-5 text-sky-500/40" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* System Architecture Diagram */}
      <div className="bg-[#101827] border border-[#263347] rounded-2xl p-8 space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <Database className="w-6 h-6 text-purple-400" />
          <span>Full-Stack Architecture Overview</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
          
          <div className="p-5 rounded-xl bg-[#080D18] border border-[#263347] space-y-3">
            <div className="flex items-center justify-between text-sky-400 font-bold">
              <span>Frontend Presentation</span>
              <Globe className="w-4 h-4" />
            </div>
            <ul className="space-y-1.5 text-[#AAB5C5]">
              <li>* React 18 + Vite</li>
              <li>* Tailwind CSS Dark Architecture</li>
              <li>* Framer Motion Animations</li>
              <li>* Recharts Visualization Engine</li>
              <li>* Responsive Grid &amp; Tab State</li>
            </ul>
          </div>

          <div className="p-5 rounded-xl bg-[#080D18] border border-[#263347] space-y-3">
            <div className="flex items-center justify-between text-indigo-400 font-bold">
              <span>API &amp; Application Layer</span>
              <Cpu className="w-4 h-4" />
            </div>
            <ul className="space-y-1.5 text-[#AAB5C5]">
              <li>* FastAPI Asynchronous Server</li>
              <li>* Pydantic Schema Validation</li>
              <li>* SSRF Defense &amp; Safe Fetch</li>
              <li>* SQLite + SQLAlchemy ORM</li>
              <li>* PyPDF &amp; BeautifulSoup Parsers</li>
            </ul>
          </div>

          <div className="p-5 rounded-xl bg-[#080D18] border border-[#263347] space-y-3">
            <div className="flex items-center justify-between text-emerald-400 font-bold">
              <span>ML &amp; Inference Pipeline</span>
              <Brain className="w-4 h-4" />
            </div>
            <ul className="space-y-1.5 text-[#AAB5C5]">
              <li>* Scikit-Learn TF-IDF N-grams</li>
              <li>* Logistic Regression Classifier</li>
              <li>* Calibrated Passive Aggressive</li>
              <li>* Joblib Serialized Pipelines</li>
              <li>* Feature Attribution Vectors</li>
            </ul>
          </div>

        </div>
      </div>

    </div>
  );
}

