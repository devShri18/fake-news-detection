import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import NewsInputCard from '../components/NewsInputCard';
import PredictionResultCard from '../components/PredictionResultCard';
import AnalysisDashboard from '../components/AnalysisDashboard';
import { predictNews } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { addToast } = useToast();
  const location = useLocation();

  // If redirected from Examples page with prefilled article
  useEffect(() => {
    if (location.state?.sampleText) {
      setInputText(location.state.sampleText);
      const detectionElement = document.getElementById('detection-section');
      if (detectionElement) {
        detectionElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.state]);

  const handleDetectNews = async () => {
    const textToAnalyze = inputText.trim();
    if (!textToAnalyze) {
      addToast('Please enter or paste news text before running detection.', 'error');
      return;
    }

    if (textToAnalyze.length < 15) {
      addToast('Text is too short. Please provide at least 15 characters for a meaningful analysis.', 'error');
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const data = await predictNews(textToAnalyze, true);
      setResult(data);
      addToast(`Analysis complete: Classified as ${data.prediction} NEWS (${Math.round(data.confidence * 100)}% confidence).`, 'success');
      
      // Smooth scroll to analysis dashboard
      setTimeout(() => {
        const dashboard = document.getElementById('analysis-dashboard');
        if (dashboard) {
          dashboard.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);

    } catch (error) {
      const errorMsg = error.response?.data?.detail || 'Failed to connect to ML prediction backend. Please ensure the server is running.';
      addToast(errorMsg, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* 1. Hero Section matching screenshot */}
      <HeroSection />

      {/* 2. Main Detection Section: Two Cards Side by Side matching screenshot */}
      <section id="detection-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Left Card: Enter News Article */}
          <div className="h-full">
            <NewsInputCard
              inputText={inputText}
              setInputText={setInputText}
              onDetectNews={handleDetectNews}
              isLoading={isLoading}
            />
          </div>

          {/* Right Card: Prediction Result */}
          <div className="h-full">
            <PredictionResultCard
              result={result}
              isLoading={isLoading}
            />
          </div>

        </div>

        {/* 3. Detailed Analysis Dashboard (Appears below upon prediction) */}
        {result && (
          <div id="analysis-dashboard">
            <AnalysisDashboard result={result} />
          </div>
        )}
      </section>
    </div>
  );
}

