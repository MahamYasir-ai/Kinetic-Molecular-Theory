import React, { useState } from 'react';
import { ParticleCanvas, SimMode } from './ParticleCanvas';
import { BoylesLawGraph, CharlesLawGraph } from './SlideDiagrams';
import { Play, Pause, RotateCcw } from 'lucide-react';

type LabTab = 'states' | 'diffusion' | 'boyle' | 'charles';

export const ParticleLabView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LabTab>('states');
  const [tempK, setTempK] = useState(300);
  const [boyleVol, setBoyleVol] = useState(60);
  const [running, setRunning] = useState(true);
  const [resetKey, setResetKey] = useState(0);

  const getSimMode = (): SimMode => {
    if (activeTab === 'states') return 'heating';
    if (activeTab === 'diffusion') return 'diffusion';
    if (activeTab === 'boyle') return 'boyle';
    return 'charles';
  };

  const [diffSubMode, setDiffSubMode] = useState<'diffusion' | 'brownian'>('diffusion');

  const resolvedMode: SimMode = activeTab === 'diffusion' ? diffSubMode : getSimMode();

  const phaseLabel =
    tempK <= 270
      ? 'Solid Lattice (Vibrating)'
      : tempK <= 375
      ? 'Liquid Phase (Sliding)'
      : 'Gas Phase (Rapid Translation)';

  const boylePressure = Math.round(6000 / Math.max(15, boyleVol));
  const charlesVol = Math.round(tempK);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Interactive Particle Simulation Lab</h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Manipulate temperature and volume in real time to connect microscopic particle collisions to macroscopic laws.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
          {[
            { id: 'states' as const, label: 'States & Heating' },
            { id: 'diffusion' as const, label: 'Diffusion & Brownian' },
            { id: 'boyle' as const, label: "Boyle's Law Syringe" },
            { id: 'charles' as const, label: "Charles's Law Balloon" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setResetKey((k) => k + 1);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-white text-blue-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Zone Sandbox Layout (65% Stage / 35% Control Deck) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-stretch">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#071426] aspect-[16/10] shadow-sm">
            <ParticleCanvas
              key={`${resolvedMode}-${resetKey}`}
              mode={resolvedMode}
              temperatureK={tempK}
              volumePct={boyleVol}
              running={running}
            />
          </div>

          {(activeTab === 'boyle' || activeTab === 'charles') && (
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-semibold text-slate-700 mb-2">
                {activeTab === 'boyle'
                  ? 'Live Pressure-Volume Curve (Constant Temperature)'
                  : 'Live Volume-Temperature Curve (Constant Pressure, Kelvin Scale)'}
              </div>
              <div className="max-w-md mx-auto">
                {activeTab === 'boyle' ? (
                  <BoylesLawGraph activeVolume={boyleVol} />
                ) : (
                  <CharlesLawGraph activeTempK={tempK} dark={false} />
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Control & Concept Deck */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">Experiment Controls</h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap"
                >
                  {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {running ? 'Pause' : 'Resume'}
                </button>
                <button
                  type="button"
                  onClick={() => setResetKey((k) => k + 1)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
                  aria-label="Reset particles"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>
            </div>

            {activeTab === 'diffusion' && (
              <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    setDiffSubMode('diffusion');
                    setResetKey((k) => k + 1);
                  }}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                    diffSubMode === 'diffusion' ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Perfume Diffusion
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDiffSubMode('brownian');
                    setResetKey((k) => k + 1);
                  }}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                    diffSubMode === 'brownian' ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Brownian Motion
                </button>
              </div>
            )}

            {activeTab !== 'boyle' && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-800">
                  <label htmlFor="lab-temp-slider">Absolute Temperature (T)</label>
                  <span className="font-mono text-blue-700 tabular-nums">
                    {tempK} K ({(tempK - 273.15).toFixed(0)} °C)
                  </span>
                </div>
                <input
                  id="lab-temp-slider"
                  type="range"
                  min={activeTab === 'charles' ? 200 : 100}
                  max={520}
                  step={10}
                  value={tempK}
                  onChange={(e) => setTempK(Number(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>{activeTab === 'charles' ? '200 K' : '100 K (Cold)'}</span>
                  <span>300 K</span>
                  <span>520 K (Hot)</span>
                </div>
              </div>
            )}

            {activeTab === 'boyle' && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-800">
                  <label htmlFor="lab-vol-slider">Syringe Gas Volume (V)</label>
                  <span className="font-mono text-blue-700 tabular-nums">{boyleVol} cm³</span>
                </div>
                <input
                  id="lab-vol-slider"
                  type="range"
                  min={25}
                  max={100}
                  step={5}
                  value={boyleVol}
                  onChange={(e) => setBoyleVol(Number(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>25 cm³ (Compressed)</span>
                  <span>100 cm³ (Expanded)</span>
                </div>
              </div>
            )}

            {/* Live Measurements */}
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="text-xs font-semibold text-slate-700">Live Microscopic &amp; Macroscopic Readouts</div>
              {activeTab === 'states' && (
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Current State:</span>
                    <span className="font-semibold text-blue-800">{phaseLabel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Relative Avg KE:</span>
                    <span className="font-mono text-slate-900">{(tempK / 300).toFixed(2)}× (at 300 K = 1.00×)</span>
                  </div>
                </div>
              )}
              {activeTab === 'diffusion' && (
                <p className="text-xs text-slate-700 leading-relaxed">
                  {diffSubMode === 'diffusion'
                    ? 'Raise temperature to watch amber perfume molecules mix faster across the chamber due to higher average molecular speeds.'
                    : 'Watch the amber pollen/smoke speck trace an unpredictable zigzag path caused by unbalanced collisions from unseen fluid molecules.'}
                </p>
              )}
              {activeTab === 'boyle' && (
                <div className="space-y-1 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-sans">Constant T:</span>
                    <span className="text-slate-900">300 K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-sans">Pressure (P = 6000/V):</span>
                    <span className="text-blue-700 font-bold">{boylePressure} kPa</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-sans">P × V Product:</span>
                    <span className="text-amber-700 font-semibold">{boylePressure * boyleVol} kPa·cm³</span>
                  </div>
                </div>
              )}
              {activeTab === 'charles' && (
                <div className="space-y-1 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-sans">Constant Pressure:</span>
                    <span className="text-slate-900">101.3 kPa (1 atm)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-sans">Balloon Volume (V):</span>
                    <span className="text-blue-700 font-bold">{charlesVol} cm³</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-sans">V / T Ratio:</span>
                    <span className="text-amber-700 font-semibold">1.00 cm³/K</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-200 pt-3">
            Notice that particle diameters stay fixed across all temperatures—heating increases molecular speed and interparticle spacing, never the size of individual molecules.
          </p>
        </div>
      </div>
    </section>
  );
};
