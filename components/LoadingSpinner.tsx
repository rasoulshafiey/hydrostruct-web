
import React from 'react';
import { BrainCircuit } from './Icons';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-xl shadow-lg">
      <div className="relative">
        <BrainCircuit className="w-16 h-16 text-blue-500" />
        <div className="absolute top-0 right-0 w-16 h-16 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
      <h3 className="mt-6 text-xl font-semibold text-slate-700">در حال تحلیل هوشمند...</h3>
      <p className="mt-2 text-slate-500">لطفاً چند لحظه صبر کنید. این فرآیند ممکن است کمی طول بکشد.</p>
    </div>
  );
};

export default LoadingSpinner;
