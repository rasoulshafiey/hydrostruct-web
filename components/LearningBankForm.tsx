import React, { useState } from 'react';
import ImageUploader from './ImageUploader';
import { ArrowRight, Database } from './Icons';

interface LearningBankFormProps {
  onClose: () => void;
  onSubmitSuccess: () => void;
}

const InputField: React.FC<{ label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean; placeholder?: string }> = ({ label, name, value, onChange, required, placeholder }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-slate-700 mb-1">{label}{required && <span className="text-red-500">*</span>}</label>
        <input type="text" id={name} name={name} value={value} onChange={onChange} required={required} placeholder={placeholder} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
    </div>
);

const SelectField: React.FC<{ label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; required?: boolean; children: React.ReactNode }> = ({ label, name, value, onChange, required, children }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-slate-700 mb-1">{label}{required && <span className="text-red-500">*</span>}</label>
        <select id={name} name={name} value={value} onChange={onChange} required={required} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
            {children}
        </select>
    </div>
);

const TextAreaField: React.FC<{ label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; rows?: number, placeholder?: string }> = ({ label, name, value, onChange, rows = 3, placeholder }) => (
     <div>
        <label htmlFor={name} className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        <textarea id={name} name={name} value={value} onChange={onChange} rows={rows} placeholder={placeholder} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
    </div>
);


const LearningBankForm: React.FC<LearningBankFormProps> = ({ onClose, onSubmitSuccess }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    material: '',
    length: '',
    width: '',
    height: '',
    condition: 'سالم',
    damageCause: '',
    purpose: '',
    reconstructionSuggestion: '',
  });
  const [error, setError] = useState('');

  const handleImageSelect = (file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) {
        setError("لطفا یک تصویر از سازه انتخاب کنید.");
        return;
    }
    setError('');
    // In a real app, you would send this data to a backend server.
    // For now, we'll just log it and show a success message.
    console.log("Submitting learning data:", { ...formData, image: imageFile.name });
    onSubmitSuccess();
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6 sm:p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">افزودن داده به بانک یادگیری</h2>
        <button onClick={onClose} className="text-slate-500 hover:text-slate-700">
          <ArrowRight className="w-6 h-6 transform" />
        </button>
      </div>
      <p className="text-slate-500 mb-6">با تکمیل این فرم به دقت و هوشمندی اپلیکیشن کمک می‌کنید. اطلاعات شما برای آموزش مدل هوش مصنوعی استفاده خواهد شد.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">تصویر سازه <span className="text-red-500">*</span></label>
            <ImageUploader onImageSelect={handleImageSelect} imagePreview={imagePreview} />
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>

        <InputField label="نام سازه" name="name" value={formData.name} onChange={handleChange} required placeholder="مثال: سد خاکی روستای امید"/>
        
        <div className="grid md:grid-cols-2 gap-6">
            <SelectField label="نوع سازه" name="type" value={formData.type} onChange={handleChange} required>
                <option value="">انتخاب کنید...</option>
                <option value="سد">سد</option>
                <option value="بند">بند</option>
                <option value="سرریز">سرریز</option>
                <option value="گابیون">گابیون</option>
                <option value="دیواره حفاظتی">دیواره حفاظتی</option>
                <option value="دیگر">دیگر</option>
            </SelectField>
            <SelectField label="جنس سازه" name="material" value={formData.material} onChange={handleChange} required>
                <option value="">انتخاب کنید...</option>
                <option value="خاکی">خاکی</option>
                <option value="سنگی">سنگی</option>
                <option value="بتنی">بتنی</option>
                <option value="فلزی">فلزی</option>
                <option value="ترکیبی">ترکیبی</option>
            </SelectField>
        </div>
        
        <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">ابعاد تقریبی (متر)</label>
            <div className="grid grid-cols-3 gap-4">
                <InputField label="طول" name="length" value={formData.length} onChange={handleChange} placeholder="مثال: ۶۰"/>
                <InputField label="عرض" name="width" value={formData.width} onChange={handleChange} placeholder="مثال: ۸"/>
                <InputField label="ارتفاع" name="height" value={formData.height} onChange={handleChange} placeholder="مثال: ۱۲"/>
            </div>
        </div>

        <SelectField label="وضعیت سازه" name="condition" value={formData.condition} onChange={handleChange} required>
            <option value="سالم">سالم</option>
            <option value="تخریب جزئی">تخریب جزئی</option>
            <option value="تخریب کامل">تخریب کامل</option>
        </SelectField>

        {formData.condition !== 'سالم' && (
            <TextAreaField label="علت احتمالی تخریب" name="damageCause" value={formData.damageCause} onChange={handleChange} placeholder="مثال: آبشستگی پای دیواره، فرسایش تاج"/>
        )}

        <InputField label="کاربرد سازه" name="purpose" value={formData.purpose} onChange={handleChange} required placeholder="مثال: کنترل سیلاب، ذخیره آب کشاورزی"/>
        
        <TextAreaField label="پیشنهاد بازسازی (اختیاری)" name="reconstructionSuggestion" value={formData.reconstructionSuggestion} onChange={handleChange} placeholder="پیشنهاد خود برای تعمیر یا بازسازی را بنویسید."/>

        <div className="pt-4 border-t border-slate-200">
             <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-all"
              >
                <Database className="w-6 h-6" />
                <span>ثبت و ارسال داده</span>
              </button>
        </div>
      </form>
    </div>
  );
};

export default LearningBankForm;
