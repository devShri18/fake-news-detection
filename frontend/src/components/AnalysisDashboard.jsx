import React, { useState } from 'react';
import { 
  BarChart2, 
  PieChart as PieIcon, 
  FileSpreadsheet, 
  Type, 
  Hash, 
  Clock, 
  Brain, 
  Copy, 
  Check, 
  Download, 
  Layers, 
  Activity, 
  HelpCircle,
  TrendingUp,
  Smile,
  Frown,
  Meh
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { useToast } from '../context/ToastContext';

export default function AnalysisDashboard({ result }) {
  const [copied, setCopied] = useState(false);
  const { addToast } = useToast();

  if (!result) return null;

  const isFake = result.prediction === 'FAKE';
  const confidencePercent = Math.round(result.confidence * 100);

  // Recharts Data for Probability distribution
  const probabilityData = [
    { name: 'Fake News', value: isFake ? confidencePercent : 100 - confidencePercent, color: '#FF4757' },
    { name: 'Real News', value: !isFake ? confidencePercent : 100 - confidencePercent, color: '#2ECC71' },
  ];

  // Recharts Data for Word Frequencies
  const wordFreqData = (result.word_frequencies || []).map(item => ({
    word: item.word,
    count: item.count
  }));

  // Handle Copy Summary
  const handleCopySummary = () => {
    const summaryText = `[Fake News Detector Analysis Report]
Prediction: ${result.prediction}
Confidence: ${confidencePercent}%
Model: ${result.model_name}
Words: ${result.statistics.total_words} | Characters: ${result.statistics.total_chars}
Sentences: ${result.statistics.sentence_count} | Avg Word Length: ${result.statistics.avg_word_length}
Sentiment: ${result.sentiment.label} (Score: ${result.sentiment.score})
Timestamp: ${result.timestamp}
Disclaimer: AI predictions are probabilistic linguistic estimates and do not independently verify factual accuracy.`;

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    addToast('Analysis summary copied to clipboard.', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  // Handle Export / Download Report
  const handleDownloadReport = () => {
    const reportText = `=====================================================
FAKE NEWS DETECTOR - NLP & ML ANALYSIS REPORT
=====================================================
Timestamp: ${result.timestamp}
Model Used: ${result.model_name}
Inference Latency: ${result.processing_time_ms} ms

1. CLASSIFICATION RESULT
-----------------------------------------------------
Prediction: ${result.prediction} NEWS
Calibrated Confidence: ${confidencePercent}%
Decision Explanation: ${result.explanation}

2. DESCRIPTIVE TEXT METRICS
-----------------------------------------------------
Total Words: ${result.statistics.total_words}
Total Characters: ${result.statistics.total_chars}
Sentence Count: ${result.statistics.sentence_count}
Average Word Length: ${result.statistics.avg_word_length} characters
Sentiment Polarity: ${result.sentiment.label} (Score: ${result.sentiment.score})

3. TOP TF-IDF CONTRIBUTING FEATURES
-----------------------------------------------------
${(result.top_features || []).map(f => `* ${f.term} (Impact: ${f.weight}, Leaning: ${f.direction})`).join('\n')}

=====================================================
DISCLAIMER:
${result.disclaimer}
=====================================================`;

    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fake-news-analysis-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast('Downloaded analysis report.', 'success');
  };

  return (
    <div className="mt-12 space-y-8">
      
      {/* Section Title & Action Buttons */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#263347]">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white tracking-tight">Comprehensive NLP Analysis</h3>
            <p className="text-xs sm:text-sm text-[#AAB5C5]">
              Detailed stylometric statistics, probability calibration, and feature attribution
            </p>
          </div>
        </div>

        {/* Buttons: Copy & Export */}
        <div className="flex items-center gap-2.5 self-end sm:self-auto">
          <button
            onClick={handleCopySummary}
            className="flex items-center gap-2 px-3.5 py-2 bg-[#141F30] hover:bg-[#1E2C42] border border-[#263347] text-xs font-semibold text-slate-200 rounded-xl transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-sky-400" />}
            <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
          </button>

          <button
            onClick={handleDownloadReport}
            className="flex items-center gap-2 px-3.5 py-2 bg-[#141F30] hover:bg-[#1E2C42] border border-[#263347] text-xs font-semibold text-slate-200 rounded-xl transition-all"
          >
            <Download className="w-4 h-4 text-indigo-400" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Grid: 4 Metric Cards (Prediction Summary + Text Stats) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Word Count */}
        <div className="bg-[#101827] border border-[#263347] rounded-xl p-4.5">
          <div className="flex items-center justify-between text-[#AAB5C5] mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Word Count</span>
            <Type className="w-4 h-4 text-sky-400" />
          </div>
          <p className="text-2xl font-black text-white">{result.statistics.total_words}</p>
          <span className="text-[11px] text-[#64748B]">Total lexical tokens</span>
        </div>

        {/* Character Count */}
        <div className="bg-[#101827] border border-[#263347] rounded-xl p-4.5">
          <div className="flex items-center justify-between text-[#AAB5C5] mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Characters</span>
            <Hash className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-black text-white">{result.statistics.total_chars}</p>
          <span className="text-[11px] text-[#64748B]">With whitespace &amp; punct</span>
        </div>

        {/* Sentences */}
        <div className="bg-[#101827] border border-[#263347] rounded-xl p-4.5">
          <div className="flex items-center justify-between text-[#AAB5C5] mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Sentences</span>
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-white">{result.statistics.sentence_count}</p>
          <span className="text-[11px] text-[#64748B]">Avg {result.statistics.avg_word_length} chars per word</span>
        </div>

        {/* Sentiment Analysis */}
        <div className="bg-[#101827] border border-[#263347] rounded-xl p-4.5">
          <div className="flex items-center justify-between text-[#AAB5C5] mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Sentiment Polarity</span>
            {result.sentiment.label === 'POSITIVE' ? (
              <Smile className="w-4 h-4 text-emerald-400" />
            ) : result.sentiment.label === 'NEGATIVE' ? (
              <Frown className="w-4 h-4 text-rose-400" />
            ) : (
              <Meh className="w-4 h-4 text-amber-400" />
            )}
          </div>
          <div className="flex items-baseline gap-2">
            <p className={`text-2xl font-black ${
              result.sentiment.label === 'POSITIVE' ? 'text-[#2ECC71]' :
              result.sentiment.label === 'NEGATIVE' ? 'text-[#FF4757]' : 'text-amber-400'
            }`}>
              {result.sentiment.label}
            </p>
            <span className="text-xs text-[#AAB5C5]">({result.sentiment.score})</span>
          </div>
          <span className="text-[11px] text-[#64748B]">Subjectivity: {result.sentiment.subjectivity || 0.2}</span>
        </div>

      </div>

      {/* Visualizations Section (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Chart: Recharts Word Frequencies (7 cols) */}
        <div className="lg:col-span-7 bg-[#101827] border border-[#263347] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-sky-400" />
              <h4 className="text-base font-bold text-white">Dominant Term Frequencies</h4>
            </div>
            <span className="text-xs text-[#64748B]">Non-stopword tokens</span>
          </div>

          {wordFreqData.length > 0 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={wordFreqData} layout="vertical" margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                  <XAxis type="number" stroke="#64748B" fontSize={11} />
                  <YAxis type="category" dataKey="word" stroke="#AAB5C5" fontSize={12} width={75} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0B111E', borderColor: '#263347', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#38BDF8' }}
                  />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {wordFreqData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#38BDF8' : '#818CF8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-sm text-[#64748B]">
              Insufficient unique tokens to display distribution chart.
            </div>
          )}
        </div>

        {/* Right Chart: Model Probability Distribution (5 cols) */}
        <div className="lg:col-span-5 bg-[#101827] border border-[#263347] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <PieIcon className="w-5 h-5 text-purple-400" />
                <h4 className="text-base font-bold text-white">Probability Breakdown</h4>
              </div>
              <span className="text-xs text-emerald-400 font-semibold">Calibrated</span>
            </div>
            <p className="text-xs text-[#64748B] mb-4">
              Calibrated posterior distribution generated by {result.model_name}.
            </p>

            <div className="h-44 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={probabilityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {probabilityData.map((entry, index) => (
                      <Cell key={`slice-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0B111E', borderColor: '#263347', borderRadius: '8px', color: '#fff' }} 
                    formatter={(val) => [`${val}%`, 'Posterior Probability']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#1C2638]">
            <div className="flex items-center gap-2 bg-[#141F30] p-2.5 rounded-xl border border-rose-500/20">
              <div className="w-3 h-3 rounded-full bg-[#FF4757]" />
              <div className="text-xs">
                <span className="text-[#AAB5C5] block">Fake Likelihood</span>
                <span className="font-bold text-white">{probabilityData[0].value}%</span>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-[#141F30] p-2.5 rounded-xl border border-emerald-500/20">
              <div className="w-3 h-3 rounded-full bg-[#2ECC71]" />
              <div className="text-xs">
                <span className="text-[#AAB5C5] block">Real Likelihood</span>
                <span className="font-bold text-white">{probabilityData[1].value}%</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Feature Attribution (Top Influential Words / Phrases) */}
      <div className="bg-[#101827] border border-[#263347] rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-400" />
            <h4 className="text-base font-bold text-white">Explainable AI: Key Feature Contributions</h4>
          </div>
          <span className="text-xs text-[#AAB5C5]">TF-IDF Coefficient Impact</span>
        </div>

        <p className="text-xs text-[#AAB5C5] mb-5 leading-relaxed">
          The machine learning classifier weighs specific n-grams and vocabulary patterns extracted from the text. Below are the most influential tokens extracted from this article and the direction in which they tilted the model.
        </p>

        {result.top_features && result.top_features.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {result.top_features.map((feat, idx) => (
              <div 
                key={idx}
                className={`p-3 rounded-xl border flex items-center justify-between ${
                  feat.direction === 'FAKE'
                    ? 'bg-[#180E12] border-rose-500/30 text-rose-200'
                    : 'bg-[#0E1B15] border-emerald-500/30 text-emerald-200'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white">"{feat.term}"</span>
                  <span className="text-[10px] text-[#AAB5C5]">Weight: {feat.weight}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                  feat.direction === 'FAKE'
                    ? 'bg-[#FF4757]/20 text-[#FF4757] border border-[#FF4757]/30'
                    : 'bg-[#2ECC71]/20 text-[#2ECC71] border border-[#2ECC71]/30'
                }`}>
                  Pushes {feat.direction}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-[#080D18] border border-[#263347] text-center text-xs text-[#AAB5C5]">
            No strong individual lexical outliers detected; classification was driven by broad sentence-level stylistic distribution.
          </div>
        )}
      </div>

      {/* Model Explanation Methodology Note */}
      <div className="bg-[#080D18] border border-[#263347] rounded-xl p-5 text-xs text-[#AAB5C5] space-y-2">
        <h5 className="font-semibold text-slate-200 flex items-center gap-1.5 text-sm">
          <Brain className="w-4 h-4 text-purple-400" />
          <span>Understanding Automated Linguistic Detection</span>
        </h5>
        <p className="leading-relaxed">
          This system evaluates <strong>stylometric, structural, and lexical patterns</strong> learned during supervised model training. Sensational or fabricated articles frequently exhibit hyperbole, emotional triggers, unverified assertion syntax, or colloquial phrasing. Genuine articles typically adhere to neutral AP/Reuters journalistic style.
        </p>
        <p className="text-[#64748B] italic">
          Important: Statistical correlation in text structure does not prove mathematical truth. Satirical news, breaking unvetted leaks, and novel regional dialect expressions should always be verified through primary journalistic sources.
        </p>
      </div>

    </div>
  );
}

