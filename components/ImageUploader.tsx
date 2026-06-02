'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

interface ImageUploaderProps {
  onUpload: (file: File, count: number) => void;
  isLoading: boolean;
}

const PROBLEM_COUNTS = [3, 5, 7, 10];

export function ImageUploader({ onUpload, isLoading }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [problemCount, setProblemCount] = useState<number>(5);
  const [dragOver, setDragOver] = useState(false);

  function handleFile(file: File) {
    if (!file.type.startsWith('image/')) return;
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleSubmit() {
    if (selectedFile) onUpload(selectedFile, problemCount);
  }

  return (
    <div className="space-y-6">
      {/* Drop zone */}
      <div
        className={`
          relative border-3 border-dashed rounded-3xl p-8 text-center cursor-pointer
          transition-all duration-200
          ${dragOver ? 'border-sky-400 bg-sky-100 scale-[1.02]' : 'border-sky-300 bg-white/60 hover:bg-white/80 hover:border-sky-400'}
          ${preview ? 'border-sky-400' : ''}
        `}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
        />

        {preview ? (
          <div className="relative">
            <Image
              src={preview}
              alt="업로드된 문제"
              width={400}
              height={300}
              className="mx-auto max-h-64 object-contain rounded-2xl shadow-md"
              style={{ width: 'auto', height: 'auto', maxHeight: '256px' }}
            />
            <p className="mt-3 text-sky-600 text-sm font-medium">클릭하면 다른 사진으로 변경할 수 있어요</p>
          </div>
        ) : (
          <div className="py-6">
            <div className="text-6xl mb-4">📷</div>
            <p className="text-sky-700 font-bold text-lg mb-2">문제 사진을 올려주세요!</p>
            <p className="text-sky-500 text-sm">클릭하거나 사진을 끌어다 놓으세요</p>
            <p className="text-sky-400 text-xs mt-2">JPG, PNG, WEBP 형식 지원</p>
          </div>
        )}
      </div>

      {/* Problem count selector */}
      <div className="bg-white/70 rounded-2xl p-5 shadow-sm">
        <p className="text-sky-700 font-bold text-center mb-4">📝 몇 문제 만들까요?</p>
        <div className="flex justify-center gap-3">
          {PROBLEM_COUNTS.map((count) => (
            <button
              key={count}
              onClick={() => setProblemCount(count)}
              className={`
                w-14 h-14 rounded-2xl font-bold text-lg transition-all duration-200
                hover:scale-110 active:scale-95 shadow-sm
                ${problemCount === count
                  ? 'bg-sky-400 text-white shadow-md scale-110 ring-2 ring-sky-300 ring-offset-1'
                  : 'bg-sky-100 text-sky-600 hover:bg-sky-200'
                }
              `}
            >
              {count}
            </button>
          ))}
        </div>
        <p className="text-center text-sky-500 text-sm mt-3">유사 문제 <span className="font-bold text-sky-600">{problemCount}개</span> + 빈칸 채우기 10개 생성</p>
      </div>

      {/* Generate button */}
      <button
        onClick={handleSubmit}
        disabled={!selectedFile || isLoading}
        className={`
          w-full py-4 rounded-2xl font-bold text-xl transition-all duration-200 shadow-md
          ${selectedFile && !isLoading
            ? 'bg-sky-400 hover:bg-sky-500 text-white hover:shadow-lg active:scale-[0.98] hover:scale-[1.01]'
            : 'bg-sky-200 text-sky-400 cursor-not-allowed'
          }
        `}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin">🐾</span> 문제 만드는 중...
          </span>
        ) : (
          '🐶 문제 생성하기!'
        )}
      </button>
    </div>
  );
}
