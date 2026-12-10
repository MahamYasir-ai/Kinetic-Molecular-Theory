import React, { useEffect, useState } from 'react';
import { SLIDES } from '../data/slidesData';
import { SlideRenderer } from './SlideRenderer';
import { Play, Pause, RotateCcw, Clock } from 'lucide-react';

export const DemoPlaybookView: React.FC = () => {
  const demoSlides = SLIDES.filter((s) => s.isDemoSlide);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsElapsed((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const mins = Math.floor(secondsElapsed / 60);
  const secs = secondsElapsed % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const currentSlide = demoSlides[selectedIdx];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">5-Minute Tutor Demo Playbook</h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Curated 7-slide teaching demonstration sequence designed for a crisp 5-minute recruitment or classroom demo.
          </p>
        </div>

        {/* Rehearsal Timer */}
        <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-4 py-2">
          <Clock className="w-4 h-4 text-blue-700" />
          <span className="font-mono text-base font-bold text-slate-900 tabular-nums">
            {formattedTime} <span className="text-xs font-normal text-slate-500">/ 05:00</span>
          </span>
          <button
            type="button"
            onClick={() => setTimerRunning((r) => !r)}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md bg-blue-700 text-white hover:bg-blue-800 transition-colors"
          >
            {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {timerRunning ? 'Pause' : 'Start Timer'}
          </button>
          <button
            type="button"
            onClick={() => {
              setTimerRunning(false);
              setSecondsElapsed(0);
            }}
            className="p-1.5 rounded-md text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Reset rehearsal timer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Opening Hook Box */}
      <div className="rounded-xl bg-[#0A192F] text-white p-5 border border-slate-800">
        <div className="text-xs font-semibold text-amber-400 mb-1.5">
          Recommended Class Opening Line (0:00 – 0:30)
        </div>
        <p className="text-sm md:text-base text-slate-100 leading-relaxed italic">
          &ldquo;Before we begin, I want you to imagine something. I spray perfume in one corner of this classroom. You are sitting at the opposite end. I haven&apos;t thrown anything towards you, yet after a few moments, you can smell it. So here&apos;s today&apos;s question: how did those tiny particles travel all the way to you? Let&apos;s discover the invisible world of matter.&rdquo;
        </p>
      </div>

      {/* Sequence Rail + Live Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-2">
          <div className="text-xs font-semibold text-slate-600 mb-2">
            Demo Sequence ({demoSlides.length} Selected Slides)
          </div>
          {demoSlides.map((s, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                  active
                    ? 'bg-blue-50 border-blue-300 text-blue-950'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-0.5">
                  <span className="font-mono font-semibold text-blue-700">
                    Slide {s.displayLabel}
                  </span>
                  <span className="font-mono text-slate-500 tabular-nums">{s.demoTiming}</span>
                </div>
                <div className="text-sm font-semibold truncate">{s.title}</div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 space-y-4">
          <SlideRenderer slide={currentSlide} />
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold text-blue-800 mb-1">
              Teaching Notes for Slide {currentSlide.displayLabel} ({currentSlide.demoTiming})
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{currentSlide.speakerNotes}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
