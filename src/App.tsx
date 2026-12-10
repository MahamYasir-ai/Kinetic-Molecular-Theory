import React, { useEffect, useMemo, useState } from 'react';
import { SLIDES } from './data/slidesData';
import { SlideRenderer } from './components/SlideRenderer';
import { ParticleLabView } from './components/ParticleLabView';
import { DemoPlaybookView } from './components/DemoPlaybookView';
import { PracticeAndKeyView } from './components/PracticeAndKeyView';
import { exportPresentationPptx } from './utils/exportPptx';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  BookOpen,
} from 'lucide-react';

type WorkspaceView = 'deck' | 'demo' | 'lab' | 'practice';

export default function App() {
  const [view, setView] = useState<WorkspaceView>('deck');
  const [deckFilter, setDeckFilter] = useState<'all' | 'demo'>('all');
  const [currentSlideNumber, setCurrentSlideNumber] = useState<number>(1);
  const [showNotes, setShowNotes] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const visibleSlides = useMemo(
    () => (deckFilter === 'demo' ? SLIDES.filter((s) => s.isDemoSlide) : SLIDES),
    [deckFilter]
  );

  const activeSlide = useMemo(
    () => SLIDES.find((s) => s.number === currentSlideNumber) || visibleSlides[0],
    [currentSlideNumber, visibleSlides]
  );

  const activeIndexInVisible = useMemo(
    () => Math.max(0, visibleSlides.findIndex((s) => s.number === activeSlide.number)),
    [visibleSlides, activeSlide]
  );

  const goPrev = () => {
    if (activeIndexInVisible > 0) {
      setCurrentSlideNumber(visibleSlides[activeIndexInVisible - 1].number);
    }
  };

  const goNext = () => {
    if (activeIndexInVisible < visibleSlides.length - 1) {
      setCurrentSlideNumber(visibleSlides[activeIndexInVisible + 1].number);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (view !== 'deck') return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleExportPptx = async () => {
    setIsExporting(true);
    setExportError(null);
    try {
      await exportPresentationPptx();
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'Unable to generate PowerPoint file.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleJumpToSlide = (num: number) => {
    setDeckFilter('all');
    setCurrentSlideNumber(num);
    setView('deck');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => setView('deck')}
            className="text-lg font-bold tracking-tight text-[#0A192F] whitespace-nowrap shrink-0 text-left"
          >
            Kinetic Theory Studio
          </button>

          {/* Zone 2: 4 Single-line Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {[
              { id: 'deck' as const, label: 'Slide Deck' },
              { id: 'demo' as const, label: '5-Min Demo' },
              { id: 'lab' as const, label: 'Particle Lab' },
              { id: 'practice' as const, label: 'Practice & Key' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  view === item.id
                    ? 'text-blue-700 border-blue-700 font-semibold'
                    : 'text-slate-600 border-transparent hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleExportPptx}
              disabled={isExporting}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0A192F] text-white hover:bg-blue-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              {isExporting ? 'Building PPTX...' : 'Download PPTX'}
            </button>
          </div>
        </div>

        {/* Mobile Nav Row */}
        <div className="flex md:hidden border-t border-slate-100 px-3 py-1.5 gap-2 overflow-x-auto">
          {[
            { id: 'deck' as const, label: 'Slide Deck' },
            { id: 'demo' as const, label: '5-Min Demo' },
            { id: 'lab' as const, label: 'Particle Lab' },
            { id: 'practice' as const, label: 'Practice & Key' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`px-3 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 ${
                view === item.id ? 'bg-blue-50 text-blue-800' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {exportError && (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-3">
          <div className="px-4 py-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
            Export error: {exportError}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {view === 'deck' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-5">
            {/* Workspace Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Kinetic Molecular Theory of Matter
                </h1>
                <p className="text-xs sm:text-sm text-slate-600">
                  Grade 9 Matric Physics · 24-Slide University-Style Lecture Deck
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
                  <button
                    type="button"
                    onClick={() => {
                      setDeckFilter('all');
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      deckFilter === 'all' ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    All 24 Slides
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeckFilter('demo');
                      if (!activeSlide.isDemoSlide) {
                        const firstDemo = SLIDES.find((s) => s.isDemoSlide);
                        if (firstDemo) setCurrentSlideNumber(firstDemo.number);
                      }
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      deckFilter === 'demo' ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    5-Min Demo (7)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowNotes((n) => !n)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                    showNotes
                      ? 'bg-blue-50 border-blue-200 text-blue-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {showNotes ? 'Hide Notes' : 'Speaker Notes'}
                </button>

                <button
                  type="button"
                  onClick={() => setIsFullscreen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  Present
                </button>
              </div>
            </div>

            {/* Slide Rail + 16:9 Stage */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Slide Index Rail */}
              <aside className="lg:col-span-3 rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Lecture Outline</span>
                  <span className="font-mono text-slate-500 tabular-nums">
                    {activeIndexInVisible + 1} / {visibleSlides.length}
                  </span>
                </div>
                <div className="max-h-[540px] overflow-y-auto thin-scroll divide-y divide-slate-100">
                  {visibleSlides.map((s) => {
                    const isCurrent = s.number === activeSlide.number;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setCurrentSlideNumber(s.number)}
                        className={`w-full text-left px-3.5 py-2.5 transition-colors ${
                          isCurrent ? 'bg-blue-50 text-blue-950' : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] mb-0.5">
                          <span className={`font-mono font-semibold ${isCurrent ? 'text-blue-700' : 'text-slate-500'}`}>
                            Slide {s.displayLabel}
                          </span>
                          <span className="text-slate-500 truncate max-w-[120px]">{s.section}</span>
                        </div>
                        <div className="text-xs font-semibold leading-snug truncate">{s.title}</div>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Main 16:9 Stage + Controls */}
              <div className="lg:col-span-9 space-y-4">
                <SlideRenderer slide={activeSlide} onJumpToSlide={handleJumpToSlide} />

                {/* Slide Stepping Controls */}
                <div className="flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl px-4 py-2.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={activeIndexInVisible === 0}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </button>

                  <div className="text-xs text-slate-600 font-medium text-center">
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      Slide {activeSlide.displayLabel}
                    </span>
                    <span className="mx-2 text-slate-300">·</span>
                    <span>{activeSlide.title}</span>
                  </div>

                  <button
                    type="button"
                    onClick={goNext}
                    disabled={activeIndexInVisible === visibleSlides.length - 1}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0A192F] text-white hover:bg-blue-800 disabled:opacity-40 transition-colors"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Presenter Speaker Notes Drawer */}
                {showNotes && (
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-semibold text-blue-800">
                        Lecturer Speaker Notes · Slide {activeSlide.displayLabel}
                      </span>
                      {activeSlide.isDemoSlide && (
                        <span className="text-[11px] font-mono text-amber-700 font-semibold">
                          5-Min Demo Slot ({activeSlide.demoTiming})
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{activeSlide.speakerNotes}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {view === 'demo' && <DemoPlaybookView />}
        {view === 'lab' && <ParticleLabView />}
        {view === 'practice' && <PracticeAndKeyView />}
      </main>

      {/* Fullscreen Classroom Presentation Overlay */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-[#050C17] flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between text-xs text-slate-300 max-w-6xl w-full mx-auto pb-2">
            <span>
              Slide {activeSlide.displayLabel} · {activeSlide.title}
            </span>
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition-colors"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              Exit Presentation
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center min-h-0">
            <div className="w-full max-w-6xl">
              <SlideRenderer slide={activeSlide} onJumpToSlide={handleJumpToSlide} />
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 pt-3">
            <button
              type="button"
              onClick={goPrev}
              disabled={activeIndexInVisible === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-800 text-white hover:bg-slate-700 disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>
            <span className="font-mono text-xs text-slate-300 tabular-nums">
              {activeIndexInVisible + 1} / {visibleSlides.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              disabled={activeIndexInVisible === visibleSlides.length - 1}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-40 transition-colors"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
