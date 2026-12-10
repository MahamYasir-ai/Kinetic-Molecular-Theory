import React, { useState } from 'react';
import { CONCEPTUAL_CHALLENGES, PRACTICE_MCQS, WORKED_PROBLEMS } from '../data/slidesData';
import { CheckCircle2, Eye, EyeOff } from 'lucide-react';

export const PracticeAndKeyView: React.FC = () => {
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [mcqSelected, setMcqSelected] = useState<Record<string, number>>({});
  const [showWorked, setShowWorked] = useState<Record<string, boolean>>({});

  const toggleConceptual = (id: number) =>
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900">Conceptual Challenge &amp; Matric Practice</h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Interactive multiple-choice checks, thought-provoking conceptual questions, and step-by-step gas-law calculations.
        </p>
      </div>

      {/* 5 Conceptual Challenge Questions */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Conceptual Challenge (5 Questions)</h2>
          <button
            type="button"
            onClick={() => {
              const allOpen = CONCEPTUAL_CHALLENGES.every((q) => revealedIds[q.id]);
              const next: Record<number, boolean> = {};
              CONCEPTUAL_CHALLENGES.forEach((q) => (next[q.id] = !allOpen));
              setRevealedIds(next);
            }}
            className="text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors"
          >
            {CONCEPTUAL_CHALLENGES.every((q) => revealedIds[q.id]) ? 'Hide All Answers' : 'Reveal All Answers'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {CONCEPTUAL_CHALLENGES.map((item) => {
            const isOpen = !!revealedIds[item.id];
            return (
              <div key={item.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-sm font-bold text-blue-700 pt-0.5">0{item.id}</span>
                    <p className="text-sm md:text-base font-semibold text-slate-900">{item.question}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleConceptual(item.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    {isOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {isOpen ? 'Hide Answer' : 'Reveal Answer'}
                  </button>
                </div>
                {isOpen && (
                  <div className="mt-3 pt-3 border-t border-slate-100 text-sm text-slate-700 space-y-1">
                    <div className="text-xs font-mono font-semibold text-amber-700">
                      Core Mechanism: {item.keyMechanism}
                    </div>
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* MCQs + Worked Numericals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Multiple-Choice Check</h2>
          {PRACTICE_MCQS.map((mcq, idx) => {
            const picked = mcqSelected[mcq.id];
            return (
              <div key={mcq.id} className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="text-sm font-semibold text-slate-900">
                  {idx + 1}. {mcq.question}
                </div>
                <div className="space-y-1.5">
                  {mcq.options.map((opt, oIdx) => {
                    const isPicked = picked === oIdx;
                    const isCorrect = oIdx === mcq.correctIndex;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => setMcqSelected((prev) => ({ ...prev, [mcq.id]: oIdx }))}
                        className={`w-full text-left px-3.5 py-2 text-xs md:text-sm rounded-lg border transition-colors ${
                          picked !== undefined
                            ? isCorrect
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium'
                              : isPicked
                              ? 'bg-rose-50 border-rose-400 text-rose-950'
                              : 'bg-slate-50 border-slate-200 text-slate-600'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-400'
                        }`}
                      >
                        <span className="font-mono font-semibold mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    <strong>Explanation:</strong> {mcq.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Matric Numerical Practice &amp; Working</h2>
          {WORKED_PROBLEMS.map((wp) => {
            const open = !!showWorked[wp.id];
            return (
              <div key={wp.id} className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-blue-700">{wp.category}</span>
                  <button
                    type="button"
                    onClick={() => setShowWorked((prev) => ({ ...prev, [wp.id]: !prev[wp.id] }))}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors"
                  >
                    {open ? 'Hide Working' : 'Show Worked Solution'}
                  </button>
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">{wp.prompt}</p>
                {open && (
                  <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                    <div className="font-mono text-slate-700">
                      <strong>Given:</strong> {wp.given.join(' · ')}
                    </div>
                    <div className="font-mono text-slate-900">
                      <strong>Formula:</strong> {wp.formula}
                    </div>
                    <div className="font-mono bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1 text-slate-800">
                      {wp.steps.map((s, idx) => (
                        <div key={idx}>{s}</div>
                      ))}
                    </div>
                    <div className="font-mono font-bold text-blue-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Final Answer: {wp.finalAnswer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
