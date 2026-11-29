import React, { useState } from 'react';
import { 
  FileText, 
  UploadCloud, 
  Globe, 
  Search, 
  Clipboard, 
  Trash2, 
  Loader2, 
  AlertCircle,
  FileCheck,
  Check
} from 'lucide-react';
import { uploadDocument, extractFromUrl } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function NewsInputCard({ 
  inputText, 
  setInputText, 
  onDetectNews, 
  isLoading 
}) {
  const [activeTab, setActiveTab] = useState('text'); // 'text' | 'upload' | 'url'
  const [urlInput, setUrlInput] = useState('');
  const [isFetchingUrl, setIsFetchingUrl] = useState(false);
  const [isUploadingFile, setIsUploadingFile] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const { addToast } = useToast();

  const MAX_CHARS = 5000;

  // Handle Clipboard Paste
  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (!text) {
        addToast('Clipboard is empty.', 'info');
        return;
      }
      setInputText(text.slice(0, MAX_CHARS));
      addToast('Pasted text from clipboard.', 'success');
    } catch (err) {
      addToast('Clipboard permission was denied or not supported.', 'error');
    }
  };

  // Handle Clear Text
  const handleClearText = () => {
    setInputText('');
    setUploadedFileName('');
    addToast('Cleared article text.', 'info');
  };

  // Handle File Upload (.txt, .pdf)
  const processFile = async (file) => {
    if (!file) return;

    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.txt') && !lower.endsWith('.pdf')) {
      addToast('Only .txt and .pdf files are supported.', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      addToast('File exceeds maximum size limit of 5 MB.', 'error');
      return;
    }

    setIsUploadingFile(true);
    try {
      const data = await uploadDocument(file);
      if (data.extracted_text) {
        setInputText(data.extracted_text.slice(0, MAX_CHARS));
        setUploadedFileName(file.name);
        setActiveTab('text');
        addToast(`Extracted ${data.word_count} words from ${file.name}. Review and click Detect News.`, 'success');
      }
    } catch (error) {
      const msg = error.response?.data?.detail || 'Failed to extract text from file.';
      addToast(msg, 'error');
    } finally {
      setIsUploadingFile(false);
    }
  };

  const handleFileDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Handle URL Extraction
  const handleExtractUrl = async (e) => {
    e.preventDefault();
    if (!urlInput.trim()) {
      addToast('Please enter a valid news article URL.', 'error');
      return;
    }

    if (!urlInput.startsWith('http://') && !urlInput.startsWith('https://')) {
      addToast('URL must start with http:// or https://', 'error');
      return;
    }

    setIsFetchingUrl(true);
    try {
      const data = await extractFromUrl(urlInput.trim());
      if (data.extracted_text) {
        setInputText(data.extracted_text.slice(0, MAX_CHARS));
        setActiveTab('text');
        addToast(`Successfully extracted article: "${data.title || 'Web article'}". Review below.`, 'success');
      }
    } catch (error) {
      const msg = error.response?.data?.detail || 'Unable to extract article content. Please paste the article text manually.';
      addToast(msg, 'error');
    } finally {
      setIsFetchingUrl(false);
    }
  };

  return (
    <div className="bg-[#101827] border border-[#263347] rounded-2xl p-6 sm:p-7 shadow-xl glow-card flex flex-col justify-between h-full">
      <div>
        
        {/* Card Header: Icon + Heading */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">Enter News Article</h3>
          </div>
          {uploadedFileName && (
            <span className="text-xs bg-[#141F30] border border-sky-500/30 text-sky-300 px-2.5 py-1 rounded-full flex items-center gap-1.5 truncate max-w-[180px]">
              <FileCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span className="truncate">{uploadedFileName}</span>
            </span>
          )}
        </div>

        {/* Segmented Tabs (Text | Upload File | URL) */}
        <div className="flex items-center bg-[#0B111E] p-1 rounded-xl border border-[#263347] mb-5">
          <button
            onClick={() => setActiveTab('text')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ${
              activeTab === 'text'
                ? 'bg-[#1E2C42] text-sky-300 shadow-sm border border-sky-500/30'
                : 'text-[#AAB5C5] hover:text-white hover:bg-[#141F30]/60'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Text</span>
          </button>

          <button
            onClick={() => setActiveTab('upload')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ${
              activeTab === 'upload'
                ? 'bg-[#1E2C42] text-sky-300 shadow-sm border border-sky-500/30'
                : 'text-[#AAB5C5] hover:text-white hover:bg-[#141F30]/60'
            }`}
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload File</span>
          </button>

          <button
            onClick={() => setActiveTab('url')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ${
              activeTab === 'url'
                ? 'bg-[#1E2C42] text-sky-300 shadow-sm border border-sky-500/30'
                : 'text-[#AAB5C5] hover:text-white hover:bg-[#141F30]/60'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>URL</span>
          </button>
        </div>

        {/* Tab 1 Content: Text Input Area */}
        {activeTab === 'text' && (
          <div className="space-y-3">
            <div className="relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value.slice(0, MAX_CHARS))}
                placeholder="Paste the news article or headline here..."
                rows={9}
                className="w-full bg-[#080D18] border border-[#263347] focus:border-sky-500/60 focus:ring-1 focus:ring-sky-500/50 rounded-xl p-4 text-sm text-slate-100 placeholder-[#475569] resize-none outline-none transition-all leading-relaxed"
              />
              
              {/* Quick Floating Controls inside textarea bottom-right */}
              <div className="absolute right-3 bottom-3 flex items-center gap-2 bg-[#101827]/90 backdrop-blur-md px-2 py-1 rounded-lg border border-[#263347]">
                <button
                  type="button"
                  onClick={handlePasteClipboard}
                  title="Paste from clipboard"
                  className="p-1 text-[#AAB5C5] hover:text-white hover:bg-[#1E2C42] rounded transition-colors"
                >
                  <Clipboard className="w-3.5 h-3.5" />
                </button>
                {inputText && (
                  <button
                    type="button"
                    onClick={handleClearText}
                    title="Clear text"
                    className="p-1 text-[#AAB5C5] hover:text-rose-400 hover:bg-[#1E2C42] rounded transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Character Counter */}
            <div className="flex items-center justify-between text-xs text-[#AAB5C5] px-1">
              <span>{inputText.length}/{MAX_CHARS} characters</span>
              {inputText.length > 0 && inputText.length < 15 && (
                <span className="text-amber-400">Minimum 15 characters recommended for best accuracy</span>
              )}
            </div>
          </div>
        )}

        {/* Tab 2 Content: Upload File Drag & Drop */}
        {activeTab === 'upload' && (
          <div className="space-y-3">
            <div
              onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleFileDrop}
              className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                dragActive 
                  ? 'border-sky-400 bg-sky-500/10' 
                  : 'border-[#263347] hover:border-sky-500/50 bg-[#080D18]'
              }`}
            >
              <input
                type="file"
                id="file-upload"
                accept=".txt,.pdf"
                onChange={handleFileChange}
                className="hidden"
                disabled={isUploadingFile}
              />
              <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                {isUploadingFile ? (
                  <div className="flex flex-col items-center gap-2">
                    <Loader2 className="w-10 h-10 text-sky-400 animate-spin" />
                    <p className="text-sm text-slate-200">Extracting text from document...</p>
                  </div>
                ) : (
                  <>
                    <div className="p-3 rounded-full bg-sky-500/10 text-sky-400 mb-3">
                      <UploadCloud className="w-8 h-8" />
                    </div>
                    <p className="text-sm font-semibold text-white mb-1">
                      Drag &amp; drop document or <span className="text-sky-400 underline">browse</span>
                    </p>
                    <p className="text-xs text-[#AAB5C5]">
                      Supports .txt and text-based .pdf files (Max 5 MB)
                    </p>
                  </>
                )}
              </label>
            </div>
            <p className="text-xs text-[#64748B] flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Scanned image-only PDFs require selectable text. Extracted text will appear in the Text tab.</span>
            </p>
          </div>
        )}

        {/* Tab 3 Content: URL Extractor */}
        {activeTab === 'url' && (
          <form onSubmit={handleExtractUrl} className="space-y-3">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">Public News Article URL</label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://example.com/news/article-headline"
                  className="flex-1 bg-[#080D18] border border-[#263347] focus:border-sky-500/60 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-[#475569] outline-none"
                  disabled={isFetchingUrl}
                />
                <button
                  type="submit"
                  disabled={isFetchingUrl || !urlInput.trim()}
                  className="px-5 py-2.5 bg-[#1E2C42] hover:bg-[#283B58] text-sky-300 border border-sky-500/30 rounded-xl text-sm font-semibold transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {isFetchingUrl ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Fetch Article'}
                </button>
              </div>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Protected by SSRF security validation. Only public web articles are parsed. If extraction fails due to paywalls or dynamic JavaScript, paste text directly.
            </p>
          </form>
        )}

      </div>

      {/* Primary Action Button: Detect News */}
      <div className="mt-6 pt-4 border-t border-[#1C2638]">
        <button
          onClick={onDetectNews}
          disabled={isLoading || !inputText.trim()}
          className="w-full py-3.5 px-6 rounded-xl font-bold text-white text-base bg-gradient-to-r from-[#FF4757] to-[#C91835] hover:brightness-110 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed shadow-glow-red transition-all duration-200 flex items-center justify-center gap-2.5"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Analyzing Linguistic Patterns...</span>
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              <span>Detect News</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
}

