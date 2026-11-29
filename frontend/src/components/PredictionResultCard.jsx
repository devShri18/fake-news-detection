import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldAlert, 
  CheckCircle2, 
  X, 
  Check, 
  AlertCircle, 
  Info, 
  Clock, 
  Cpu, 
  Sparkles,
  HelpCircle
} from 'lucide-react';

export default function PredictionResultCard({ result, isLoading }) {
  const isFake = result?.prediction === 'FAKE';
  const confidencePercent = result?.confidence ? Math.round(result.confidence * 100) : 0;

  return (
    <div className="bg-[#101827] border border-[#263347] rounded-2xl p-6 sm:p-7 shadow-xl glow-card flex flex-col justify-between h-full">
      <div>
        
        {/* Card Header: Red/Coral target icon + Heading */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-lg border ${
              result 
                ? isFake 
                  ? 'bg-rose-500/10 border-rose-500/30 text-[#FF4757]' 
                  : 'bg-emerald-500/10 border-emerald-500/30 text-[#2ECC71]'
                : 'bg-rose-500/10 border-rose-500/20 text-[#FF4757]'
            }`}>
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">Prediction Result</h3>
          </div>
          
          {result && (
            <span className="text-xs text-[#AAB5C5] flex items-center gap-1.5 bg-[#141F30] px-2.5 py-1 rounded-full border border-[#263347]">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              <span>{result.processing_time_ms} ms</span>
            </span>
          )}
        </div>

        {/* Dynamic Content: Empty State or Result Card */}
        <AnimatePresence mode="wait">
          {!result && !isLoading && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-[280px] rounded-xl border border-dashed border-[#263347] bg-[#080D18]/50 flex flex-col items-center justify-center p-8 text-center"
            >
              <div className="p-4 rounded-full bg-[#141F30] text-[#64748B] mb-3">
                <HelpCircle className="w-8 h-8" />
              </div>
              <p className="text-sm font-medium text-slate-300 mb-1">
                Your analysis result will appear here.
              </p>
              <p className="text-xs text-[#AAB5C5] max-w-xs">
                Paste an article text, upload a document, or enter a URL on the left and click Detect News.
              </p>
            </motion.div>
          )}

          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-[280px] rounded-xl border border-[#263347] bg-[#080D18]/80 flex flex-col items-center justify-center p-8 text-center space-y-4"
            >
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-[#263347] border-t-[#FF4757] animate-spin" />
                <Cpu className="w-6 h-6 text-sky-400 absolute inset-0 m-auto" />
              </div>
              <p className="text-sm font-semibold text-white">Extracting NLP Features...</p>
              <p className="text-xs text-[#AAB5C5]">Evaluating TF-IDF n-grams and calculating calibrated decision probabilities</p>
            </motion.div>
          )}

          {result && !isLoading && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              
              {/* Inner Result Badge matching screenshot faithfully */}
              <div 
                className={`rounded-2xl p-6 flex items-center justify-center gap-4 transition-all duration-300 border ${
                  isFake 
                    ? 'bg-gradient-to-r from-[#2A1016] via-[#35141D] to-[#250E14] border-[#FF4757]/40 shadow-glow-red' 
                    : 'bg-gradient-to-r from-[#0C2419] via-[#103022] to-[#0A1F15] border-[#2ECC71]/40 shadow-glow-green'
                }`}
              >
                {/* Circular Icon with X or Checkmark */}
                <div 
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-white shrink-0 shadow-lg ${
                    isFake ? 'bg-[#FF4757]' : 'bg-[#2ECC71]'
                  }`}
                >
                  {isFake ? (
                    <X className="w-8 h-8 stroke-[3]" />
                  ) : (
                    <Check className="w-8 h-8 stroke-[3]" />
                  )}
                </div>

                {/* Big Heading Text */}
                <div className="flex flex-col">
                  <span 
                    className={`text-2xl sm:text-3xl font-black tracking-wider ${
                      isFake ? 'text-[#FF4757]' : 'text-[#2ECC71]'
                    }`}
                  >
                    {isFake ? 'FAKE NEWS' : 'REAL NEWS'}
                  </span>
                  <span className="text-xs text-[#AAB5C5]">
                    {result.model_name}
                  </span>
                </div>
              </div>

              {/* Confidence Score Row */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300 font-medium">Confidence Score</span>
                  <span className="text-white font-bold text-base">
                    {confidencePercent}%
                  </span>
                </div>

                {/* Animated Progress Bar */}
                <div className="h-3 w-full bg-[#1C2638] rounded-full overflow-hidden p-0.5 border border-[#263347]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${confidencePercent}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full transition-all ${
                      isFake 
                        ? 'bg-gradient-to-r from-[#FF5E62] to-[#FF4757] shadow-[0_0_12px_rgba(255,71,87,0.7)]' 
                        : 'bg-gradient-to-r from-[#34D399] to-[#2ECC71] shadow-[0_0_12px_rgba(46,204,113,0.7)]'
                    }`}
                  />
                </div>
              </div>

              {/* Alert Explanation Box matching screenshot */}
              <div 
                className={`p-4 rounded-xl border flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${
                  isFake 
                    ? 'bg-[#1F1014] border-[#FF4757]/30 text-rose-200' 
                    : 'bg-[#0E2018] border-[#2ECC71]/30 text-emerald-200'
                }`}
              >
                <div className="p-1 rounded-full shrink-0 mt-0.5">
                  <AlertCircle className={`w-5 h-5 ${isFake ? 'text-[#FF4757]' : 'text-[#2ECC71]'}`} />
                </div>
                <div>
                  <p className="font-normal text-slate-200">
                    {result.explanation}
                  </p>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Mandatory Scientific Disclaimer */}
      <div className="mt-6 pt-4 border-t border-[#1C2638]">
        <div className="flex items-start gap-2 text-[11px] text-[#64748B] leading-tight">
          <Info className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
          <p>
            {result?.disclaimer || "AI predictions are estimates and do not independently verify factual accuracy. Cross-check important claims with reliable sources."}
          </p>
        </div>
      </div>

    </div>
  );
}

