'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Subject, AnalysisResult, GeneratedProblems, AppStep } from '@/types';
import { SubjectSelector } from '@/components/SubjectSelector';
import { ImageUploader } from '@/components/ImageUploader';
import { ResultView } from '@/components/ResultView';
import { CuteDog } from '@/components/CuteDog';

export default function Home() {
  const [step, setStep] = useState<AppStep>('subject');
  const [subject, setSubject] = useState<Subject | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [problems, setProblems] = useState<GeneratedProblems | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleSubjectSelect(s: Subject) {
    setSubject(s);
    setStep('upload');
  }

  async function handleUpload(file: File, count: number) {
    if (!subject) return;
    setError(null);
    setStep('analyzing');

    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('subject', subject);

      const analyzeRes = await fetch('/api/analyze', { method: 'POST', body: formData });
      if (!analyzeRes.ok) throw new Error('문제 분석에 실패했습니다.');
      const analysisData: AnalysisResult = await analyzeRes.json();
      setAnalysis(analysisData);

      setStep('generating');

      const generateRes = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, analysis: analysisData, count }),
      });
      if (!generateRes.ok) throw new Error('문제 생성에 실패했습니다.');
      const problemsData: GeneratedProblems = await generateRes.json();
      setProblems(problemsData);

      setStep('result');
    } catch (e) {
      setError(e instanceof Error ? e.message : '오류가 발생했습니다.');
      setStep('upload');
    }
  }

  function handleReset() {
    setStep('subject');
    setSubject(null);
    setAnalysis(null);
    setProblems(null);
    setError(null);
  }

  const isLoading = step === 'analyzing' || step === 'generating';

  return (
    <div className="min-h-screen py-8 px-4">

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10">
          <div className="flex justify-center items-center gap-5 mb-4">
            {/* Left dog photo */}
            <div className="relative flex-shrink-0">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <Image
                  src="/dog.png"
                  alt="귀여운 강아지"
                  width={96}
                  height={96}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
              {/* Speech bubble */}
              <div className="absolute -top-10 -left-2 bg-white border-2 border-sky-200 rounded-2xl px-3 py-1.5 text-xs font-bold text-sky-600 shadow-sm whitespace-nowrap">
                안녕하세요! 👋
                <div className="absolute bottom-[-8px] left-6 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white" />
              </div>
            </div>

            {/* Title */}
            <div>
              <h1 className="text-4xl font-black text-sky-700 drop-shadow-sm leading-tight">효은이의</h1>
              <h1 className="text-4xl font-black text-sky-600 drop-shadow-sm leading-tight">오답노트 ✏️</h1>
            </div>

            {/* Right dog photo mirrored */}
            <div className="relative flex-shrink-0">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg scale-x-[-1]">
                <Image
                  src="/dog.png"
                  alt="귀여운 강아지"
                  width={96}
                  height={96}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
              {/* Speech bubble */}
              <div className="absolute -top-10 -right-2 bg-white border-2 border-sky-200 rounded-2xl px-3 py-1.5 text-xs font-bold text-sky-600 shadow-sm whitespace-nowrap scale-x-[-1]">
                같이 공부해요! 📚
                <div className="absolute bottom-[-8px] right-6 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white" />
              </div>
            </div>
          </div>
          <p className="text-sky-500 font-medium">AI가 도와주는 스마트 학습! 문제 사진을 올리면 유사 문제를 만들어줘요 ✨</p>
        </header>

        {/* Step indicator */}
        {step !== 'result' && (
          <div className="flex justify-center gap-3 mb-8">
            {[
              { key: 'subject', label: '과목 선택', icon: '📚' },
              { key: 'upload', label: '사진 업로드', icon: '📷' },
              { key: 'analyzing', label: '분석 중', icon: '🔍' },
              { key: 'generating', label: '문제 생성', icon: '✏️' },
            ].map((s, i) => {
              const steps = ['subject', 'upload', 'analyzing', 'generating'];
              const currentIdx = steps.indexOf(step);
              const itemIdx = steps.indexOf(s.key);
              const isDone = itemIdx < currentIdx;
              const isCurrent = s.key === step;
              return (
                <div key={s.key} className="flex items-center gap-1">
                  <div className={`
                    flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold transition-all
                    ${isCurrent ? 'bg-sky-400 text-white shadow-md' : isDone ? 'bg-sky-200 text-sky-600' : 'bg-white/50 text-sky-300'}
                  `}>
                    <span>{s.icon}</span>
                    <span>{s.label}</span>
                  </div>
                  {i < 3 && <span className="text-sky-300 text-xs mx-0.5">→</span>}
                </div>
              );
            })}
          </div>
        )}

        {/* Main content */}
        <main className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg border border-sky-100 p-6 md:p-8">
          {/* Error */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-600 text-sm font-medium">
              ⚠️ {error}
            </div>
          )}

          {/* Step: subject */}
          {step === 'subject' && (
            <div>
              <h2 className="text-2xl font-black text-sky-700 text-center mb-2">어떤 과목을 공부할까요?</h2>
              <p className="text-sky-400 text-center text-sm mb-8">과목을 선택하면 AI가 맞춤 문제를 만들어줘요!</p>
              <SubjectSelector selected={subject} onSelect={handleSubjectSelect} />
              <div className="flex justify-center mt-8">
                <div className="relative">
                  <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-sky-200 shadow-lg mx-auto bg-white">
                    <Image src="/dog-cartoon.png" alt="강아지 캐릭터" width={112} height={112} className="object-contain w-full h-full p-1" />
                  </div>
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white border-2 border-sky-200 rounded-2xl px-3 py-1.5 text-xs font-bold text-sky-600 shadow-sm whitespace-nowrap">
                    과목을 골라봐요! 🎒
                    <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step: upload */}
          {step === 'upload' && subject && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={() => setStep('subject')}
                  className="text-sky-400 hover:text-sky-600 font-bold text-sm flex items-center gap-1"
                >
                  ← 과목 변경
                </button>
                <div className="bg-sky-100 text-sky-700 px-4 py-2 rounded-full font-bold text-sm">
                  현재 과목: {subject}
                </div>
              </div>
              <h2 className="text-2xl font-black text-sky-700 text-center mb-2">문제 사진을 올려주세요!</h2>
              <p className="text-sky-400 text-center text-sm mb-6">오답 문제나 어려운 문제 사진을 찍어 올려보세요 📸</p>
              <ImageUploader onUpload={handleUpload} isLoading={isLoading} />
            </div>
          )}

          {/* Step: loading */}
          {isLoading && (
            <div className="text-center py-16">
              <div className="relative inline-block mb-6">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-sky-300 shadow-lg mx-auto animate-bounce">
                  <Image src="/dog.png" alt="강아지" width={128} height={128} className="object-cover w-full h-full" />
                </div>
              </div>
              <h2 className="text-2xl font-black text-sky-700 mb-3">
                {step === 'analyzing' ? '문제를 분석하고 있어요! 🔍' : '문제를 만들고 있어요! ✏️'}
              </h2>
              <p className="text-sky-500 font-medium">
                {step === 'analyzing'
                  ? 'AI가 사진 속 문제를 꼼꼼히 살펴보고 있어요...'
                  : '열심히 유사 문제와 빈칸 채우기를 만드는 중...'}
              </p>
              <div className="flex justify-center gap-2 mt-6">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-3 h-3 rounded-full bg-sky-400 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Step: result */}
          {step === 'result' && analysis && problems && subject && (
            <ResultView
              subject={subject}
              analysis={analysis}
              problems={problems}
              onReset={handleReset}
            />
          )}
        </main>

      </div>
    </div>
  );
}
