import React, { useState, useEffect } from 'react';
import { 
  History as HistoryIcon, 
  Search, 
  Trash2, 
  Download, 
  Eye, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Calendar, 
  Loader2, 
  X,
  FileText,
  Filter
} from 'lucide-react';
import { getHistory, deleteHistoryItem, clearAllHistory } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function History() {
  const [historyItems, setHistoryItems] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLabel, setFilterLabel] = useState(''); // '' | 'FAKE' | 'REAL'
  const [selectedRecord, setSelectedRecord] = useState(null); // for detail modal
  const { addToast } = useToast();

  const fetchHistory = async () => {
    setIsLoading(true);
    try {
      const params = {};
      if (searchQuery.trim()) params.search = searchQuery.trim();
      if (filterLabel) params.filter_label = filterLabel;

      const data = await getHistory(params);
      setHistoryItems(data.items || []);
      setTotalCount(data.total || 0);
    } catch (err) {
      addToast('Could not load analysis history from server.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [filterLabel]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchHistory();
  };

  const handleDeleteItem = async (id) => {
    if (!window.confirm('Are you sure you want to delete this analysis record?')) return;
    try {
      await deleteHistoryItem(id);
      setHistoryItems(prev => prev.filter(item => item.id !== id));
      setTotalCount(prev => prev - 1);
      if (selectedRecord?.id === id) setSelectedRecord(null);
      addToast('Record deleted.', 'info');
    } catch (err) {
      addToast('Failed to delete history record.', 'error');
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm('Are you sure you want to permanently clear all analysis history?')) return;
    try {
      await clearAllHistory();
      setHistoryItems([]);
      setTotalCount(0);
      setSelectedRecord(null);
      addToast('Analysis history cleared successfully.', 'info');
    } catch (err) {
      addToast('Failed to clear history.', 'error');
    }
  };

  // Export History as CSV
  const handleExportCSV = () => {
    if (historyItems.length === 0) {
      addToast('No history records to export.', 'info');
      return;
    }

    const headers = ['ID', 'Prediction', 'Confidence', 'Word Count', 'Char Count', 'Latency (ms)', 'Created At', 'Article Text'];
    const rows = historyItems.map(item => [
      item.id,
      item.prediction,
      `${Math.round(item.confidence * 100)}%`,
      item.word_count,
      item.char_count,
      item.processing_time_ms,
      `"${item.created_at}"`,
      `"${(item.full_text || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fake-news-history-${Date.now()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast('Exported prediction history as CSV.', 'success');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Page Header & Top Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#263347]">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
            <HistoryIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Prediction History</h1>
            <p className="text-xs sm:text-sm text-[#AAB5C5]">
              Persisted analyses saved in local SQLite database ({totalCount} total records)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          {historyItems.length > 0 && (
            <>
              <button
                onClick={handleExportCSV}
                className="flex items-center gap-2 px-3.5 py-2 bg-[#141F30] hover:bg-[#1E2C42] border border-[#263347] text-xs font-semibold text-slate-200 rounded-xl transition-all"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Export CSV</span>
              </button>
              <button
                onClick={handleClearAll}
                className="flex items-center gap-2 px-3.5 py-2 bg-[#201014] hover:bg-[#32131C] border border-rose-500/30 text-xs font-semibold text-rose-300 rounded-xl transition-all"
              >
                <Trash2 className="w-4 h-4 text-[#FF4757]" />
                <span>Clear All</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Search Bar & Filter Buttons */}
      <div className="bg-[#101827] border border-[#263347] rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
        
        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:max-w-md">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search within article text..."
            className="w-full bg-[#080D18] border border-[#263347] focus:border-sky-500/60 rounded-xl pl-10 pr-20 py-2 text-sm text-slate-100 placeholder-[#475569] outline-none"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1 bg-[#1E2C42] hover:bg-sky-600 text-sky-200 rounded-lg text-xs font-medium transition-all"
          >
            Search
          </button>
        </form>

        {/* Filter Badges */}
        <div className="flex items-center gap-2 self-stretch md:self-auto justify-end">
          <span className="text-xs text-[#64748B] flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </span>
          <button
            onClick={() => setFilterLabel('')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filterLabel === '' ? 'bg-sky-500 text-white' : 'bg-[#141F30] text-[#AAB5C5] hover:text-white'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterLabel('FAKE')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filterLabel === 'FAKE' ? 'bg-[#FF4757] text-white' : 'bg-[#141F30] text-[#AAB5C5] hover:text-white'
            }`}
          >
            Fake Only
          </button>
          <button
            onClick={() => setFilterLabel('REAL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filterLabel === 'REAL' ? 'bg-[#2ECC71] text-white' : 'bg-[#141F30] text-[#AAB5C5] hover:text-white'
            }`}
          >
            Real Only
          </button>
        </div>

      </div>

      {/* History Items List / Table */}
      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 text-[#AAB5C5]">
          <Loader2 className="w-8 h-8 text-sky-400 animate-spin" />
          <span className="text-sm">Loading analysis records...</span>
        </div>
      ) : historyItems.length === 0 ? (
        <div className="bg-[#101827] border border-dashed border-[#263347] rounded-2xl p-12 text-center space-y-3">
          <HistoryIcon className="w-10 h-10 text-[#64748B] mx-auto" />
          <h3 className="text-base font-semibold text-slate-300">No Analysis History Found</h3>
          <p className="text-xs text-[#AAB5C5] max-w-sm mx-auto">
            Run an analysis from the Home detection page and ensure history saving is enabled.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {historyItems.map((item) => {
            const isFake = item.prediction === 'FAKE';
            return (
              <div
                key={item.id}
                className="bg-[#101827] border border-[#263347] hover:border-slate-600 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all"
              >
                {/* Left Info: Badge + Preview */}
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <span className={`px-3 py-1 rounded-lg text-xs font-black tracking-wider uppercase shrink-0 border mt-0.5 ${
                    isFake
                      ? 'bg-rose-500/10 text-[#FF4757] border-rose-500/30'
                      : 'bg-emerald-500/10 text-[#2ECC71] border-emerald-500/30'
                  }`}>
                    {item.prediction}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-slate-200 line-clamp-2 leading-relaxed">
                      "{item.article_preview}"
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#64748B]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.created_at}</span>
                      </span>
                      <span>*</span>
                      <span>{item.word_count} words</span>
                      <span>*</span>
                      <span>{Math.round(item.confidence * 100)}% confidence</span>
                    </div>
                  </div>
                </div>

                {/* Right Actions: View details + Delete */}
                <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                  <button
                    onClick={() => setSelectedRecord(item)}
                    className="p-2 bg-[#141F30] hover:bg-[#1E2C42] border border-[#263347] text-sky-400 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="p-2 bg-[#141F30] hover:bg-rose-950/60 border border-[#263347] hover:border-rose-500/40 text-[#64748B] hover:text-[#FF4757] rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#101827] border border-[#263347] rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-scale-up">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-[#263347] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase border ${
                  selectedRecord.prediction === 'FAKE'
                    ? 'bg-rose-500/10 text-[#FF4757] border-rose-500/30'
                    : 'bg-emerald-500/10 text-[#2ECC71] border-emerald-500/30'
                }`}>
                  {selectedRecord.prediction} NEWS
                </span>
                <span className="text-xs text-[#AAB5C5]">
                  Confidence: {Math.round(selectedRecord.confidence * 100)}%
                </span>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1 text-[#AAB5C5] hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Full Article */}
            <div className="p-6 overflow-y-auto space-y-4 text-sm text-slate-200 leading-relaxed">
              <div className="text-xs text-[#64748B] flex items-center justify-between pb-2 border-b border-[#1C2638]">
                <span>Analyzed on {selectedRecord.created_at}</span>
                <span>{selectedRecord.word_count} words | {selectedRecord.char_count} chars</span>
              </div>
              <p className="whitespace-pre-wrap">{selectedRecord.full_text}</p>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-[#263347] bg-[#0A101D] flex justify-end">
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-5 py-2 bg-[#1E2C42] hover:bg-[#283A54] text-white rounded-xl text-xs font-semibold"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

