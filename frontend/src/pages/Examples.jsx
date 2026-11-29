import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Tag, 
  CheckCircle, 
  AlertCircle, 
  FileText,
  Bookmark
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function Examples() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const examples = [
    {
      id: 1,
      expected: 'REAL',
      category: 'Science & Astronomy',
      title: 'NASA James Webb Space Telescope Discovers Distant Galaxy From Early Universe',
      preview: 'Astronomers analyzing deep-field observations from the James Webb Space Telescope reported the detection of a luminous galaxy dating back to within 300 million years of the Big Bang. Spectral data confirmed the galaxy\'s high redshift, providing key insights into cosmic dawn.',
      fullText: 'Astronomers analyzing deep-field observations from the James Webb Space Telescope reported the detection of a luminous galaxy dating back to within 300 million years of the Big Bang. The research, published in the Astrophysical Journal, indicates that early galaxy formation occurred earlier and more vigorously than previous cosmological models predicted. Spectral data confirmed the galaxy\'s high redshift, providing key insights into the cosmic dawn and early stellar populations.',
      tokens: ['astronomers', 'spectral data', 'astrophysical journal', 'redshift']
    },
    {
      id: 2,
      expected: 'FAKE',
      category: 'Conspiracy & Sensationalism',
      title: 'SHOCKING: Secret Government Vault Discovered Under Vatican Containing Alien DNA',
      preview: 'BOMBSHELL report reveals that military insiders have uncovered an ancient underground complex beneath the Holy See holding alien genetic material and time travel devices! Share this everywhere before it gets banned and deleted!',
      fullText: 'BOMBSHELL report reveals that military insiders have uncovered an ancient underground complex beneath the Holy See holding alien genetic material and time travel devices! Whistleblowers claim globalist elites have kept this hidden for centuries to control humanity. The mainstream media refuses to report this terrifying discovery, but patriotic hackers leaked the top-secret files. Share this everywhere before it gets banned and scrubbed from the internet forever! Wake up sheeple!',
      tokens: ['bombshell', 'whistleblowers claim', 'mainstream media refuses', 'sheeple']
    },
    {
      id: 3,
      expected: 'REAL',
      category: 'Macroeconomics & Policy',
      title: 'Federal Reserve Holds Benchmark Interest Rate Steady Amid Inflation Data',
      preview: 'Federal Reserve officials announced that the central bank will keep its key interest rate unchanged in the range of 5.25% to 5.50%. Policymakers noted that while job gains remain solid, inflation has eased over the past year.',
      fullText: 'Federal Reserve officials announced Wednesday that the central bank will keep its key interest rate unchanged in the range of 5.25% to 5.50%. In an official statement released after their two-day monetary policy meeting, policymakers noted that while job gains remain solid, inflation has eased over the past year but remains elevated above the central bank\'s 2% long-term target. Chair Jerome Powell emphasized during the press conference that incoming economic data will guide future decisions regarding rate cuts.',
      tokens: ['federal reserve', 'monetary policy', 'policymakers noted', 'rate cuts']
    },
    {
      id: 4,
      expected: 'FAKE',
      category: 'Healthcare Falsehoods',
      title: 'MIRACLE CURE: Eating Lemon Peels Completely Cures All Cancers Within 48 Hours',
      preview: 'Doctors are stunned! A revolutionary natural treatment discovered by an underground herbalist eradicates 100% of cancerous tumors in just two days without chemotherapy or radiation! Big Pharma is trying to assassinate him!',
      fullText: 'Doctors are stunned! A revolutionary natural treatment discovered by an underground herbalist eradicates 100% of cancerous tumors in just two days without chemotherapy or radiation! Greedy pharmaceutical executives are furious and trying to assassinate the doctor because this zero-cost fruit cure will destroy their multi-billion dollar chemotherapy monopoly. Read this immediately before corrupt politicians take down this website!',
      tokens: ['doctors are stunned', 'miracle cure', 'big pharma panics', 'zero cost']
    },
    {
      id: 5,
      expected: 'REAL',
      category: 'Infrastructure & Law',
      title: 'Senate Passes Bipartisan Infrastructure Investment and Jobs Act',
      preview: 'The United States Senate voted 69 to 30 on Tuesday to approve a landmark $1 trillion bipartisan infrastructure bill, allocating funds for roads, bridges, public transit, and clean drinking water.',
      fullText: 'The United States Senate voted 69 to 30 on Tuesday to approve a landmark $1 trillion bipartisan infrastructure bill. The legislation allocates funds for roads, bridges, public transit, clean drinking water, and high-speed broadband expansion across the country. Lawmakers from both parties praised the compromise following months of negotiations between the White House and a group of moderate senators. The measure now moves to the House of Representatives for further consideration before heading to the president\'s desk.',
      tokens: ['senate voted', 'bipartisan', 'legislation allocates', 'negotiations']
    },
    {
      id: 6,
      expected: 'FAKE',
      category: 'Fabricated Surveillance',
      title: 'ALERT: Government Secretly Signs Law Banning All Cash And Seizing Bank Accounts',
      preview: 'Unbelievable betrayal! Behind closed doors late last night while the nation slept, legislators passed a covert executive mandate abolishing physical paper currency starting next Monday. Withdraw your money now!',
      fullText: 'Unbelievable betrayal! Behind closed doors late last night while the nation slept, legislators passed a covert executive mandate abolishing physical paper currency starting next Monday. All personal checking accounts will be automatically frozen and converted into programmable digital tokens that can be deleted if you post unapproved opinions online. Withdraw all your money immediately before the banks lock their doors forever!',
      tokens: ['unbelievable betrayal', 'covert mandate', 'withdraw all your money', 'lock doors forever']
    }
  ];

  const handleTryExample = (example) => {
    addToast(`Loaded example: "${example.title.slice(0, 35)}..."`, 'info');
    navigate('/', { state: { sampleText: example.fullText } });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Page Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
          <Bookmark className="w-3.5 h-3.5" />
          <span>Curated Benchmark Library</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Test Case Articles &amp; Benchmarks
        </h1>
        <p className="text-base sm:text-lg text-[#AAB5C5] max-w-2xl mx-auto">
          Select any of the curated benchmark articles below to instantly evaluate the model's linguistic feature extraction and classification accuracy.
        </p>
      </div>

      {/* Grid of Examples */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {examples.map((item) => {
          const isReal = item.expected === 'REAL';
          return (
            <div 
              key={item.id}
              className="bg-[#101827] border border-[#263347] rounded-2xl p-6 flex flex-col justify-between hover:border-sky-500/40 transition-all shadow-lg"
            >
              <div className="space-y-4">
                
                {/* Header Row: Category + Expected Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#AAB5C5] flex items-center gap-1.5 bg-[#080D18] px-2.5 py-1 rounded-md border border-[#263347]">
                    <Tag className="w-3 h-3 text-sky-400" />
                    <span>{item.category}</span>
                  </span>

                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 border ${
                    isReal 
                      ? 'bg-emerald-500/10 text-[#2ECC71] border-emerald-500/30' 
                      : 'bg-rose-500/10 text-[#FF4757] border-rose-500/30'
                  }`}>
                    {isReal ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                    <span>Expected: {item.expected}</span>
                  </span>
                </div>

                {/* Article Title */}
                <h3 className="text-base sm:text-lg font-bold text-white line-clamp-2 leading-snug">
                  {item.title}
                </h3>

                {/* Article Snippet */}
                <p className="text-xs sm:text-sm text-[#AAB5C5] line-clamp-3 leading-relaxed">
                  "{item.preview}"
                </p>

                {/* Key Tokens Identified */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tokens.map((token, idx) => (
                    <span key={idx} className="text-[11px] bg-[#141F30] text-slate-300 px-2 py-0.5 rounded border border-[#263347]">
                      #{token}
                    </span>
                  ))}
                </div>

              </div>

              {/* Try Button */}
              <div className="pt-6 mt-4 border-t border-[#1C2638]">
                <button
                  onClick={() => handleTryExample(item)}
                  className="w-full py-2.5 px-4 bg-[#1E2C42] hover:bg-sky-600 hover:text-white border border-sky-500/30 text-sky-300 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Try This Example</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

