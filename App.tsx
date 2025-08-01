import React, { useState, useCallback } from 'react';
import { AnalysisReportData } from './types';
import { analyzeStructure } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import AnalysisReport from './components/AnalysisReport';
import LoadingSpinner from './components/LoadingSpinner';
import { Droplet, BrainCircuit } from './components/Icons';
import LearningBankTeaser from './components/LearningBankTeaser';
import LearningBankForm from './components/LearningBankForm';
import SubmissionSuccess from './components/SubmissionSuccess';

type ViewState = 'upload' | 'analyzing' | 'report' | 'error' | 'learningBank' | 'submissionSuccess';

const App: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string>('');
  const [analysis, setAnalysis] = useState<AnalysisReportData | null>(null);
  const [view, setView] = useState<ViewState>('upload');
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string;
      setImage(imageUrl);
      const base64String = imageUrl.split(',')[1];
      setImageBase64(base64String);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = useCallback(async () => {
    if (!imageBase64) {
      setError('لطفاً ابتدا یک تصویر انتخاب کنید.');
      setView('error');
      return;
    }
    setView('analyzing');
    setError(null);
    try {
      const result = await analyzeStructure(imageBase64);
      setAnalysis(result);
      setView('report');
    } catch (err) {
      console.error(err);
      setError('تحلیل با خطا مواجه شد. ممکن است مشکل از ارتباط با سرویس هوش مصنوعی باشد یا تصویر واضح نباشد. لطفاً دوباره تلاش کنید.');
      setView('error');
    }
  }, [imageBase64]);

  const handleReset = () => {
    setImage(null);
    setImageBase64('');
    setAnalysis(null);
    setError(null);
    setView('upload');
  };
  
  const handleContribute = () => {
    setView('learningBank');
  };
  
  const handleSubmissionSuccess = () => {
    setView('submissionSuccess');
  }

  const renderContent = () => {
    switch (view) {
      case 'analyzing':
        return <LoadingSpinner />;
      case 'report':
        return analysis && <AnalysisReport data={analysis} image={image!} onReset={handleReset} />;
      case 'error':
        return (
          <div className="text-center p-8 bg-white rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-red-600">خطا</h3>
            <p className="mt-4 text-slate-600">{error}</p>
            <button
              onClick={handleReset}
              className="mt-6 bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors"
            >
              شروع مجدد
            </button>
          </div>
        );
      case 'learningBank':
        return <LearningBankForm onClose={handleReset} onSubmitSuccess={handleSubmissionSuccess} />;
      case 'submissionSuccess':
        return <SubmissionSuccess onReset={handleReset} />;
      case 'upload':
      default:
        return (
          <div className="w-full max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 sm:p-8">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-slate-800">تحلیل سازه هیدرولیکی</h2>
                  <p className="mt-2 text-slate-500">یک تصویر از سازه مورد نظر خود (سد، بند، سرریز و ...) آپلود کنید تا تحلیل هوشمند آن را دریافت کنید.</p>
                </div>
                <ImageUploader onImageSelect={handleImageSelect} imagePreview={image} />
                <div className="mt-6">
                  <button
                    onClick={handleAnalyze}
                    disabled={!image}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-all disabled:bg-slate-300 disabled:cursor-not-allowed"
                  >
                    <BrainCircuit className="w-6 h-6" />
                    <span>شروع تحلیل هوشمند</span>
                  </button>
                </div>
              </div>
            </div>
            <LearningBankTeaser onContributeClick={handleContribute} />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center p-4 sm:p-6">
      <header className="w-full max-w-5xl mx-auto flex items-center justify-center sm:justify-start gap-3 mb-6">
         <div className="bg-blue-600 p-2 rounded-lg">
            <Droplet className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">HydroStruct AI</h1>
      </header>
      <main className="w-full max-w-5xl mx-auto flex-grow flex items-center justify-center">
        {renderContent()}
      </main>
      <footer className="w-full text-center mt-8 text-slate-500 text-sm no-print">
        <p>قدرت گرفته از هوش مصنوعی Gemini</p>
      </footer>
    </div>
  );
};

export default App;