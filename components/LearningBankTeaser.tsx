import React from 'react';
import { Database, PlusCircle } from './Icons';

const dataset = [
  { id: '001', type: 'سد خاکی', material: 'خاکی', status: 'سالم', length: 60, height: 12, purpose: 'کنترل سیلاب' },
  { id: '002', type: 'بند انحرافی', material: 'بتنی', status: 'تخریب جزئی', length: 20, height: 4, purpose: 'انتقال آب' },
  { id: '003', type: 'سرریز', material: 'سنگی', status: 'تخریب کامل', length: 8, height: 1.5, purpose: 'کنترل سطح آب' },
  { id: '004', type: 'دیواره حفاظتی', material: 'گابیون', status: 'سالم', length: 35, height: 2.5, purpose: 'جلوگیری از فرسایش' },
];

interface LearningBankTeaserProps {
    onContributeClick: () => void;
}

const LearningBankTeaser: React.FC<LearningBankTeaserProps> = ({ onContributeClick }) => {
  return (
    <div className="mt-8 p-6 bg-white rounded-xl shadow-lg border border-slate-200">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
            <Database className="w-6 h-6 text-blue-600"/>
            <h3 className="text-xl font-bold">بانک یادگیری</h3>
        </div>
        <button 
            onClick={onContributeClick}
            className="flex items-center gap-2 text-sm bg-blue-50 text-blue-700 font-semibold py-2 px-3 rounded-lg hover:bg-blue-100 transition-colors">
            <PlusCircle className="w-5 h-5"/>
            <span>افزودن داده جدید</span>
        </button>
      </div>
      <p className="mt-2 text-slate-500">
        شما هم می‌توانید با افزودن داده‌های جدید به بهبود دقت مدل کمک کنید. در زیر نمونه‌ای از داده‌های آموزشی نمایش داده شده است.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-right text-sm">
          <thead className="text-slate-700 bg-slate-100">
            <tr>
              <th className="p-2 font-semibold">نوع سازه</th>
              <th className="p-2 font-semibold">جنس</th>
              <th className="p-2 font-semibold">وضعیت</th>
              <th className="p-2 font-semibold">کاربرد</th>
            </tr>
          </thead>
          <tbody>
            {dataset.map(item => (
              <tr key={item.id} className="border-b border-slate-200 last:border-0">
                <td className="p-2">{item.type}</td>
                <td className="p-2">{item.material}</td>
                <td className="p-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${item.status === 'سالم' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-2">{item.purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LearningBankTeaser;