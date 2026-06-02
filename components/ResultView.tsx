'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnalysisResult, GeneratedProblems, Subject } from '@/types';

interface ResultViewProps {
  subject: Subject;
  analysis: AnalysisResult;
  problems: GeneratedProblems;
  onReset: () => void;
}

export function ResultView({ subject, analysis, problems, onReset }: ResultViewProps) {
  const [revealedAnswers, setRevealedAnswers] = useState<Set<number>>(new Set());
  const [revealedBlanks, setRevealedBlanks] = useState<Set<number>>(new Set());

  function toggleAnswer(id: number) {
    setRevealedAnswers((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function toggleBlank(id: number) {
    setRevealedBlanks((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <div className="space-y-8">
      {/* Analysis section */}
      <section className="bg-white/80 rounded-3xl p-6 shadow-sm border border-sky-100">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">🔍</span>
          <h2 className="text-xl font-bold text-sky-700">문제 분석 결과</h2>
        </div>
        <div className="space-y-3">
          <div className="bg-sky-50 rounded-2xl p-4">
            <p className="text-sm font-semibold text-sky-600 mb-1">📌 주제</p>
            <p className="text-sky-800 font-bold text-lg">{analysis.topic}</p>
          </div>
          <div className="bg-sky-50 rounded-2xl p-4">
            <p className="text-sm font-semibold text-sky-600 mb-2">💡 관련 개념</p>
            <div className="flex flex-wrap gap-2">
              {analysis.concepts.map((concept, i) => (
                <span key={i} className="bg-sky-200 text-sky-700 px-3 py-1 rounded-full text-sm font-medium">
                  {concept}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-sky-50 rounded-2xl p-4">
            <p className="text-sm font-semibold text-sky-600 mb-2">📚 단원 핵심 개념 요약</p>
            <p className="text-sky-800 leading-relaxed whitespace-pre-line">{analysis.chapterSummary}</p>
          </div>
        </div>
      </section>

      {/* Similar problems section */}
      <section className="bg-white/80 rounded-3xl p-6 shadow-sm border border-sky-100">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">📝</span>
          <h2 className="text-xl font-bold text-sky-700">유사 문제 ({problems.similarProblems.length}개)</h2>
        </div>
        <div className="space-y-4">
          {problems.similarProblems.map((problem) => (
            <div key={problem.id} className="bg-sky-50 rounded-2xl p-5 border border-sky-100">
              <p className="font-bold text-sky-800 mb-1 text-sm text-sky-500">문제 {problem.id}</p>
              <p className="text-sky-900 mb-3 leading-relaxed">{problem.question}</p>
              {problem.options && problem.options.length > 0 && (
                <ul className="space-y-1 mb-3">
                  {problem.options.map((opt, i) => (
                    <li key={i} className="text-sky-700 text-sm">
                      <span className="font-bold mr-1">{['①','②','③','④','⑤'][i]}</span>{opt}
                    </li>
                  ))}
                </ul>
              )}
              <button
                onClick={() => toggleAnswer(problem.id)}
                className="text-sm bg-sky-100 hover:bg-sky-200 text-sky-600 px-4 py-2 rounded-xl font-medium transition-colors"
              >
                {revealedAnswers.has(problem.id) ? '답 숨기기 🙈' : '정답 보기 👀'}
              </button>
              {revealedAnswers.has(problem.id) && (
                <div className="mt-3 p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                  <p className="text-emerald-700 font-bold text-sm">✅ 정답: {problem.answer}</p>
                  {problem.explanation && (
                    <p className="text-emerald-600 text-sm mt-1">{problem.explanation}</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Fill in blanks section */}
      <section className="bg-white/80 rounded-3xl p-6 shadow-sm border border-sky-100">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">✏️</span>
          <h2 className="text-xl font-bold text-sky-700">빈칸 채우기 (10개)</h2>
        </div>
        <div className="space-y-4">
          {problems.fillInBlanks.map((problem) => (
            <div key={problem.id} className="bg-sky-50 rounded-2xl p-5 border border-sky-100">
              <p className="font-bold text-sky-500 text-sm mb-2">빈칸 {problem.id}</p>
              <p className="text-sky-900 mb-3 leading-relaxed text-lg">{problem.sentence}</p>
              <button
                onClick={() => toggleBlank(problem.id)}
                className="text-sm bg-sky-100 hover:bg-sky-200 text-sky-600 px-4 py-2 rounded-xl font-medium transition-colors"
              >
                {revealedBlanks.has(problem.id) ? '답 숨기기 🙈' : '정답 보기 👀'}
              </button>
              {revealedBlanks.has(problem.id) && (
                <div className="mt-3 p-3 bg-yellow-50 rounded-xl border border-yellow-200">
                  <p className="text-yellow-700 font-bold text-sm">
                    ✅ 정답: {problem.answer.join(', ')}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Reset button */}
      <div className="flex flex-col items-center gap-4 pt-4">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-sky-300 shadow-lg">
            <Image src="/dog.png" alt="강아지" width={96} height={96} className="object-cover w-full h-full" />
          </div>
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white border-2 border-sky-200 rounded-2xl px-3 py-1.5 text-xs font-bold text-sky-600 shadow-sm whitespace-nowrap">
            잘했어요! 🎉
            <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white" />
          </div>
        </div>
        <button
          onClick={onReset}
          className="bg-sky-400 hover:bg-sky-500 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95"
        >
          🐾 새 문제 풀기
        </button>
      </div>
    </div>
  );
}
