
import React, { useRef } from 'react';
import { UploadCloud, Camera } from './Icons';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  imagePreview: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, imagePreview }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onImageSelect(event.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };
  
  const triggerCameraInput = () => {
    cameraInputRef.current?.click();
  };

  return (
    <div className="mt-6">
      <div className="w-full h-64 bg-slate-100 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-300 overflow-hidden">
        {imagePreview ? (
          <img src={imagePreview} alt="پیش‌نمایش سازه" className="w-full h-full object-cover" />
        ) : (
          <div className="text-center text-slate-500">
            <UploadCloud className="mx-auto h-12 w-12" />
            <p className="mt-2">تصویر خود را اینجا بکشید یا انتخاب کنید</p>
          </div>
        )}
      </div>
      
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />
      <input
        type="file"
        ref={cameraInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
        capture="environment"
      />

      <div className="grid grid-cols-2 gap-4 mt-4">
        <button
          onClick={triggerFileInput}
          className="flex items-center justify-center gap-2 w-full bg-white border border-slate-300 text-slate-700 font-semibold py-2.5 px-4 rounded-lg hover:bg-slate-50 transition-colors"
        >
          <UploadCloud className="w-5 h-5" />
          <span>انتخاب از گالری</span>
        </button>
        <button
          onClick={triggerCameraInput}
          className="flex items-center justify-center gap-2 w-full bg-white border border-slate-300 text-slate-700 font-semibold py-2.5 px-4 rounded-lg hover:bg-slate-50 transition-colors"
        >
          <Camera className="w-5 h-5" />
          <span>گرفتن عکس با دوربین</span>
        </button>
      </div>
    </div>
  );
};

export default ImageUploader;
