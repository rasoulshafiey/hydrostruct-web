
import React from 'react';
import { AnalysisReportData } from '../types';
import { Printer, RotateCcw, Building, Scale, Wrench, BarChart, CheckCircle, AlertTriangle, Clock, MapPin, ClipboardList, Wallet, Calendar } from './Icons';

interface ReportProps {
  data: AnalysisReportData;
  image: string;
  onReset: () => void;
}

const ReportSection: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 report-page">
    <div className="flex items-center gap-3 mb-3">
      <div className="text-blue-600">{icon}</div>
      <h3 className="text-lg font-bold text-slate-800">{title}</h3>
    </div>
    <div className="space-y-2 text-slate-600">{children}</div>
  </div>
);

const InfoItem: React.FC<{ label: string; value: string | null | undefined }> = ({ label, value }) => (
  value ? <p><strong className="font-semibold text-slate-700">{label}:</strong> {value}</p> : null
);

const AnalysisReport: React.FC<ReportProps> = ({ data, image, onReset }) => {
  
  const handlePrint = () => {
    window.print();
  };

  if (!data.isStructureValid) {
    return (
      <div className="text-center p-8 bg-white rounded-xl shadow-lg max-w-lg mx-auto">
        <AlertTriangle className="mx-auto h-12 w-12 text-amber-500" />
        <h3 className="mt-4 text-xl font-bold text-slate-800">تصویر نامعتبر است</h3>
        <p className="mt-2 text-slate-600">{data.invalidReason || 'تصویر آپلود شده یک سازه هیدرولیکی قابل تشخیص نیست.'}</p>
        <button
          onClick={onReset}
          className="mt-6 flex items-center justify-center gap-2 w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
          <span>تحلیل جدید</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left Column - Image & Actions */}
          <div className="md:w-1/3 space-y-4">
            <img src={image} alt="سازه تحلیل شده" className="rounded-lg w-full object-cover shadow-md" />
            <div className="space-y-2 no-print">
               <button onClick={handlePrint} className="w-full flex items-center justify-center gap-2 bg-green-600 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-green-700 transition-colors">
                 <Printer className="w-5 h-5" />
                 <span>چاپ / ذخیره PDF</span>
               </button>
               <button onClick={onReset} className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                 <RotateCcw className="w-5 h-5" />
                 <span>شروع تحلیل جدید</span>
               </button>
            </div>
          </div>

          {/* Right Column - Report Details */}
          <div className="md:w-2/3 space-y-4">
            <div className="text-center md:text-right mb-4">
               <h2 className="text-2xl font-bold text-blue-700">{data.estimatedName}</h2>
               <p className="text-slate-500">گزارش تحلیل فنی و اجرایی</p>
            </div>

            <ReportSection title="مشخصات کلی" icon={<Building className="w-6 h-6" />}>
              <InfoItem label="نوع سازه" value={data.structureType} />
              <InfoItem label="جنس سازه" value={data.material} />
              <InfoItem label="کاربرد" value={data.purpose} />
            </ReportSection>

            <ReportSection title="ابعاد تخمینی" icon={<Scale className="w-6 h-6" />}>
              <InfoItem label="ارتفاع" value={data.dimensions.height} />
              <InfoItem label="طول" value={data.dimensions.length} />
              <InfoItem label="عرض" value={data.dimensions.width} />
              <InfoItem label="شیء مرجع" value={data.dimensions.reference} />
            </ReportSection>
            
            <ReportSection title="وضعیت و تحلیل تخریب" icon={data.damageAnalysis.isDamaged ? <AlertTriangle className="w-6 h-6 text-red-500" /> : <CheckCircle className="w-6 h-6 text-green-500" />}>
              <InfoItem label="وضعیت کلی" value={data.condition} />
              {data.damageAnalysis.isDamaged && (
                <>
                  <InfoItem label="حجم تخریب" value={data.damageAnalysis.damageVolume} />
                  <InfoItem label="علت احتمالی" value={data.damageAnalysis.probableCause} />
                </>
              )}
               <InfoItem label="عمر مفید باقی‌مانده" value={data.remainingLifespan} />
            </ReportSection>

            <ReportSection title="پیشنهاد بازسازی و مقاوم‌سازی" icon={<Wrench className="w-6 h-6" />}>
              <p className="whitespace-pre-wrap">{data.reconstructionSuggestion}</p>
            </ReportSection>

            <ReportSection title="برآورد هزینه و زمان" icon={<BarChart className="w-6 h-6" />}>
                 <div className="flex items-center gap-4">
                    <Wallet className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <InfoItem label="هزینه" value={data.costAndTimeEstimate.cost} />
                 </div>
                 <div className="flex items-center gap-4">
                    <Calendar className="w-5 h-5 text-purple-600 flex-shrink-0" />
                    <InfoItem label="زمان" value={data.costAndTimeEstimate.time} />
                 </div>
            </ReportSection>

            <ReportSection title="دستور کار اولیه" icon={<ClipboardList className="w-6 h-6" />}>
              <p className="whitespace-pre-wrap">{data.preliminaryPlan}</p>
            </ReportSection>
            
            <ReportSection title="تحلیل موقعیت مکانی" icon={<MapPin className="w-6 h-6" />}>
              <p className="whitespace-pre-wrap">{data.locationAnalysis}</p>
            </ReportSection>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisReport;
