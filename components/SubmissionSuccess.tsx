import React from 'react';
import { CheckCircle, RotateCcw } from './Icons';

interface SubmissionSuccessProps {
    onReset: () => void;
}

const SubmissionSuccess: React.FC<SubmissionSuccessProps> = ({ onReset }) => {
    return (
        <div className="text-center p-8 bg-white rounded-xl shadow-lg max-w-lg mx-auto">
            <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
            <h3 className="mt-5 text-2xl font-bold text-slate-800">با تشکر از مشارکت شما!</h3>
            <p className="mt-3 text-slate-600">
                داده‌های شما با موفقیت ثبت شد. این اطلاعات به ما کمک می‌کند تا مدل هوش مصنوعی را هوشمندتر و دقیق‌تر کنیم.
            </p>
            <button
                onClick={onReset}
                className="mt-8 flex items-center justify-center gap-2 w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
                <RotateCcw className="w-5 h-5" />
                <span>بازگشت به صفحه اصلی</span>
            </button>
        </div>
    );
};

export default SubmissionSuccess;
