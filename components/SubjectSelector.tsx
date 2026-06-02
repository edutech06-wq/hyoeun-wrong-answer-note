'use client';

import { Subject } from '@/types';

interface SubjectSelectorProps {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

const SUBJECTS: { name: Subject; icon: string; color: string; bg: string; border: string }[] = [
  { name: '국어', icon: '📖', color: 'text-rose-700', bg: 'bg-rose-50', border: 'border-rose-300' },
  { name: '영어', icon: '🔤', color: 'text-violet-700', bg: 'bg-violet-50', border: 'border-violet-300' },
  { name: '수학', icon: '🔢', color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-300' },
  { name: '과학', icon: '🔬', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-300' },
  { name: '역사', icon: '🏛️', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-300' },
];

export function SubjectSelector({ selected, onSelect }: SubjectSelectorProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {SUBJECTS.map((subject) => {
        const isSelected = selected === subject.name;
        return (
          <button
            key={subject.name}
            onClick={() => onSelect(subject.name)}
            className={`
              flex flex-col items-center gap-2 px-6 py-4 rounded-2xl border-2 font-bold text-lg
              transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105 active:scale-95
              ${isSelected
                ? `${subject.bg} ${subject.border} ${subject.color} shadow-md scale-105 ring-2 ring-offset-2 ring-sky-300`
                : 'bg-white border-sky-200 text-sky-600 hover:border-sky-300'
              }
            `}
          >
            <span className="text-3xl">{subject.icon}</span>
            <span>{subject.name}</span>
          </button>
        );
      })}
    </div>
  );
}
