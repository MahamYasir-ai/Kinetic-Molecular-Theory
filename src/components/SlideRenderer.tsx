import React, { useState } from 'react';
import {
  SLIDES,
  SlideMeta,
  GENERATED_IMAGES,
  CONCEPTUAL_CHALLENGES,
  PRACTICE_MCQS,
  WORKED_PROBLEMS,
} from '../data/slidesData';
import { ParticleCanvas } from './ParticleCanvas';
import { BoylesLawGraph, CharlesLawGraph, HeatingCurveSvg, ConceptMapSvg } from './SlideDiagrams';
import { CheckCircle2, Eye, EyeOff, Atom } from 'lucide-react';

interface SlideImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

const SlideImage: React.FC<SlideImageProps> = ({ src, alt, title, className = '' }) => {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2744] to-[#1D4ED8]/40 border border-slate-700/60 text-slate-200 p-4 rounded-lg ${className}`}
      >
        <Atom className="w-8 h-8 text-cyan-400 mb-2" />
        <span className="text-xs font-medium text-center">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={`object-cover ${className}`}
    />
  );
};

interface SlideRendererProps {
  slide: SlideMeta;
  onJumpToSlide?: (slideNumber: number) => void;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({ slide, onJumpToSlide }) => {
  const [revealedMystery, setRevealedMystery] = useState(false);
  const [slideTempK, setSlideTempK] = useState(300);
  const [boyleVol, setBoyleVol] = useState(60);
  const [charlesTemp, setCharlesTemp] = useState(300);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});

  const isNavy = slide.theme === 'navy';

  const SlideFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div
      className={`relative w-full aspect-video rounded-xl overflow-hidden flex flex-col justify-between p-6 md:p-9 select-none transition-colors ${
        isNavy
          ? 'bg-[#0A192F] text-white border border-slate-800'
          : 'bg-white text-slate-900 border border-slate-200'
      }`}
    >
      {/* Top quiet header row inside 16:9 frame */}
      <div className="flex items-center justify-between text-xs tracking-wide shrink-0 pb-3 border-b border-current/10">
        <div className={`flex items-center gap-2 ${isNavy ? 'text-cyan-300' : 'text-blue-700'}`}>
          <span className="font-semibold">{slide.section}</span>
          <span aria-hidden="true" className="opacity-45">·</span>
          <span className={isNavy ? 'text-slate-300' : 'text-slate-500'}>
            Grade 9 Matric Physics
          </span>
        </div>
        <span className={`font-mono tabular-nums ${isNavy ? 'text-slate-400' : 'text-slate-500'}`}>
          Slide {slide.displayLabel} / 22
        </span>
      </div>

      {/* Main Slide Body */}
      <div className="flex-1 min-h-0 flex flex-col justify-center py-3 overflow-hidden">
        {children}
      </div>

      {/* Quiet Footer */}
      <div className="flex items-center justify-between text-[11px] shrink-0 pt-2 border-t border-current/10">
        <span className={isNavy ? 'text-slate-400' : 'text-slate-500'}>
          Kinetic Molecular Theory of Matter
        </span>
        <span className={isNavy ? 'text-amber-400/90 font-medium' : 'text-blue-700 font-medium'}>
          Particle Model &amp; Gas Laws
        </span>
      </div>
    </div>
  );

  switch (slide.kind) {
    case 'title':
      return (
        <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#071324] text-white border border-slate-800 flex flex-col justify-between p-8 md:p-11">
          <SlideImage
            src={GENERATED_IMAGES.heroMolecules}
            alt="Three-dimensional luminous molecular particles colliding inside a dark scientific space"
            title="Molecular Motion Visualization"
            className="absolute inset-0 w-full h-full opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071324]/95 via-[#0A192F]/80 to-[#0A192F]/45" />

          <div className="relative z-10 flex items-center justify-between text-xs text-cyan-300">
            <span>Grade 9 Matric Physics · Teaching Demonstration</span>
            <span className="font-mono tabular-nums text-slate-300">24-Slide Lecture Deck</span>
          </div>

          <div className="relative z-10 max-w-2xl my-auto">
            <p className="text-sm font-medium text-amber-400 mb-3">
              Physics Lecture Series · Properties &amp; Thermal Behavior of Matter
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-balance mb-4">
              Kinetic Molecular Theory of Matter
            </h1>
            <p className="text-base md:text-xl text-slate-200 leading-relaxed max-w-xl">
              Understanding Matter Through the Motion of Its Particles
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-slate-300 border-t border-white/15 pt-4">
            <span>From Solid Lattices to Gas Laws</span>
            <span>Interactive Particle Models · Worked Numericals</span>
          </div>
        </div>
      );

    case 'mystery':
      return (
        <SlideFrame>
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                {slide.title}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">{slide.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setRevealedMystery((v) => !v)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              {revealedMystery ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {revealedMystery ? 'Hide Explanation' : 'Reveal Clues'}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
            <div className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex flex-col">
              <div className="h-32 md:h-40 overflow-hidden">
                <SlideImage
                  src={GENERATED_IMAGES.perfumeMystery}
                  alt="Glass perfume bottle spraying mist into sunlit air"
                  title="Perfume Diffusion"
                  className="w-full h-full"
                />
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <p className="text-sm font-semibold text-slate-900 leading-snug">
                  1. Why does the smell of perfume spread throughout an entire room?
                </p>
                <p className="text-xs text-slate-600 mt-2">
                  {revealedMystery
                    ? 'Perfume vapor molecules move randomly at high speeds, colliding with air molecules and diffusing outward.'
                    : 'Think: Nothing threw the scent across the room—how did it travel?'}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex flex-col">
              <div className="h-32 md:h-40 overflow-hidden">
                <SlideImage
                  src={GENERATED_IMAGES.sugarDissolving}
                  alt="Sugar cube dissolving inside a glass beaker of water"
                  title="Sugar Dissolving"
                  className="w-full h-full"
                />
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <p className="text-sm font-semibold text-slate-900 leading-snug">
                  2. Why does sugar dissolve and sweeten water without stirring?
                </p>
                <p className="text-xs text-slate-600 mt-2">
                  {revealedMystery
                    ? 'Moving water molecules collide with crystal sugar molecules, pulling them into spaces between water molecules.'
                    : 'Think: Where do the solid sugar crystals disappear to?'}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex flex-col">
              <div className="h-32 md:h-40 bg-[#0A192F] p-2">
                <ParticleCanvas mode="gas" temperatureK={300} />
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <p className="text-sm font-semibold text-slate-900 leading-snug">
                  3. Why does a gas always fill the entire container it is placed in?
                </p>
                <p className="text-xs text-slate-600 mt-2">
                  {revealedMystery
                    ? 'Weak intermolecular attractions and continuous straight-line motion let gas molecules expand to every wall.'
                    : 'Think: Why doesn’t a gas settle at the bottom like water?'}
                </p>
              </div>
            </div>
          </div>
        </SlideFrame>
      );

    case 'what-is-matter':
      return (
        <SlideFrame>
          <div className="grid grid-cols-12 gap-6 items-center h-full">
            <div className="col-span-7 space-y-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{slide.title}</h2>
                <p className="text-sm text-slate-600 mt-1">{slide.subtitle}</p>
              </div>
              <div className="space-y-3 text-sm md:text-[15px] text-slate-700 leading-relaxed">
                <div className="p-3.5 rounded-lg bg-blue-50/70 border border-blue-200">
                  <span className="font-semibold text-blue-900">Classical Definition:</span>{' '}
                  Matter is anything that has <strong className="text-slate-900">mass</strong> and occupies{' '}
                  <strong className="text-slate-900">space (volume)</strong>.
                </div>
                <ul className="space-y-2.5 pl-1">
                  <li className="flex gap-2.5">
                    <span className="font-mono text-blue-700 font-semibold">01.</span>
                    <span>All everyday substances—solids, liquids, and gases—are built from unimaginably tiny discrete particles.</span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-mono text-blue-700 font-semibold">02.</span>
                    <span>These particles may be single <strong>atoms</strong> (like helium) or bonded <strong>molecules</strong> (like H₂O and O₂).</span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-mono text-blue-700 font-semibold">03.</span>
                    <span>Although an iron bar or glass of water looks motionless, its particles are in <strong>ceaseless thermal motion</strong>.</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-span-5 h-full max-h-72 rounded-xl overflow-hidden border border-slate-200 bg-[#0A192F] flex flex-col">
              <div className="flex-1 min-h-0">
                <ParticleCanvas mode="liquid" temperatureK={295} />
              </div>
              <div className="px-3.5 py-2 bg-[#0F2744] text-xs text-cyan-200 flex justify-between">
                <span>Microscopic View</span>
                <span className="font-mono">~10²³ molecules / cm³</span>
              </div>
            </div>
          </div>
        </SlideFrame>
      );

    case 'kmt-postulates':
      return (
        <SlideFrame>
          <div className="mb-3">
            <h2 className="text-2xl md:text-3xl font-bold text-white">{slide.title}</h2>
            <p className="text-sm text-cyan-200/90 mt-0.5">{slide.subtitle}</p>
          </div>
          <div className="grid grid-cols-12 gap-4 flex-1 min-h-0 items-stretch">
            <div className="col-span-8 grid grid-cols-1 gap-2">
              {[
                {
                  n: '01',
                  title: 'Matter consists of tiny particles',
                  ex: 'Example: A single drop of water contains over 1.6 × 10²¹ H₂O molecules.',
                },
                {
                  n: '02',
                  title: 'Particles are in continuous random motion',
                  ex: 'Example: Dust specks jitter in sunlit air; ink disperses in still water.',
                },
                {
                  n: '03',
                  title: 'There are empty spaces between particles',
                  ex: 'Example: Alcohol and water mix to slightly less than their summed volumes.',
                },
                {
                  n: '04',
                  title: 'Particles exert intermolecular forces on one another',
                  ex: 'Example: Water forms spherical droplets; steel resists stretching.',
                },
                {
                  n: '05',
                  title: 'Average kinetic energy depends on absolute temperature',
                  ex: 'Example: Sugar dissolves noticeably faster in hot tea than in iced water.',
                },
              ].map((item) => (
                <div
                  key={item.n}
                  className="flex items-start gap-3 px-3.5 py-2 rounded-lg bg-[#0F2744] border border-slate-700/80"
                >
                  <span className="font-mono text-xs font-semibold text-amber-400 pt-0.5">{item.n}</span>
                  <div>
                    <div className="text-sm font-semibold text-white">{item.title}</div>
                    <div className="text-xs text-slate-300">{item.ex}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="col-span-4 rounded-lg bg-[#132F54] border border-cyan-500/35 p-4 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-amber-400 mb-2">
                  Scientific Model Distinction
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  General KMT vs. Ideal Gas Model
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed mb-3">
                  Real solids, liquids, and dense gases experience strong <strong>intermolecular attractions</strong> and have finite particle volume.
                </p>
                <p className="text-xs text-cyan-200 leading-relaxed">
                  The simplified <strong>Ideal Gas Model</strong> neglects particle volume and intermolecular attraction between collisions to derive gas laws cleanly.
                </p>
              </div>
              <div className="text-[11px] font-mono text-slate-300 pt-2 border-t border-white/10">
                Real Matter ≠ Point Particles
              </div>
            </div>
          </div>
        </SlideFrame>
      );

    case 'state-solid':
    case 'state-liquid':
    case 'state-gas': {
      const stateType =
        slide.kind === 'state-solid' ? 'solid' : slide.kind === 'state-liquid' ? 'liquid' : 'gas';
      const points =
        stateType === 'solid'
          ? [
              'Particles are closely packed in an ordered lattice.',
              'Strong intermolecular attraction locks particles in fixed mean positions.',
              'Particles continuously vibrate—they are never completely motionless.',
              'Definite shape and definite volume; virtually incompressible.',
            ]
          : stateType === 'liquid'
          ? [
              'Particles remain close together with tiny interparticle spaces.',
              'Weaker intermolecular attraction than in typical solids lets particles slide past neighbors.',
              'Fluidity: liquids flow freely and adopt the shape of their container.',
              'Definite volume, no fixed shape; very low compressibility.',
            ]
          : [
              'Gas particles are widely separated compared to their own diameter.',
              'Rapid, random straight-line motion between elastic collisions.',
              'Intermolecular forces are relatively weak under ordinary conditions.',
              'No definite shape or volume; highly compressible into smaller spaces.',
            ];

      return (
        <SlideFrame>
          <div className="grid grid-cols-12 gap-6 items-center h-full">
            <div className="col-span-6 space-y-4">
              <div>
                <h2 className={`text-2xl md:text-3xl font-bold ${isNavy ? 'text-white' : 'text-slate-900'}`}>
                  {slide.title}
                </h2>
                <p className={`text-sm mt-1 ${isNavy ? 'text-cyan-200' : 'text-slate-600'}`}>
                  {slide.subtitle}
                </p>
              </div>
              <ul className="space-y-2.5">
                {points.map((pt, i) => (
                  <li
                    key={i}
                    className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                      isNavy ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    <span className={`font-mono text-xs font-semibold pt-1 ${isNavy ? 'text-amber-400' : 'text-blue-700'}`}>
                      0{i + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-6 h-full max-h-72 rounded-xl overflow-hidden border border-slate-700/60 bg-[#071426] flex flex-col">
              <div className="flex-1 min-h-0">
                <ParticleCanvas mode={stateType} temperatureK={stateType === 'solid' ? 220 : stateType === 'liquid' ? 300 : 380} />
              </div>
              <div className="px-3.5 py-2 bg-[#0F2744] text-xs text-slate-200 flex items-center justify-between">
                <span>Live Particle Model · {stateType.toUpperCase()}</span>
                <span className="font-mono text-cyan-300">
                  {stateType === 'solid'
                    ? 'Lattice Vibration'
                    : stateType === 'liquid'
                    ? 'Translational Sliding'
                    : 'Random Velocity Vectors'}
                </span>
              </div>
            </div>
          </div>
        </SlideFrame>
      );
    }

    case 'comparison-table':
      return (
        <SlideFrame>
          <div className="mb-3">
            <h2 className="text-2xl font-bold text-slate-900">{slide.title}</h2>
            <p className="text-xs text-slate-600">{slide.subtitle}</p>
          </div>
          <div className="overflow-hidden rounded-lg border border-slate-200">
            <table className="w-full text-left border-collapse text-xs md:text-[13px]">
              <thead>
                <tr className="bg-[#0A192F] text-white">
                  <th className="py-2 px-3 font-semibold">Property</th>
                  <th className="py-2 px-3 font-semibold text-cyan-300">Solid</th>
                  <th className="py-2 px-3 font-semibold text-cyan-200">Liquid</th>
                  <th className="py-2 px-3 font-semibold text-amber-300">Gas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  ['Particle Arrangement', 'Tightly packed, ordered lattice', 'Close together, disordered', 'Far apart, completely disordered'],
                  ['Interparticle Distance', 'Very small (touching)', 'Small (slightly larger than solid)', 'Very large compared to particle size'],
                  ['Particle Movement', 'Vibrate about fixed mean positions', 'Slide and roll past neighbors', 'Rapid, random straight-line motion'],
                  ['Intermolecular Forces', 'Very strong', 'Moderate (weaker than solids)', 'Weak / negligible (ordinary conditions)'],
                  ['Shape', 'Definite shape', 'Takes container shape', 'No definite shape'],
                  ['Volume', 'Definite volume', 'Definite volume', 'Fills entire container volume'],
                  ['Compressibility', 'Negligible', 'Very low', 'Highly compressible'],
                  ['Relative Kinetic Energy', 'Lowest (at same T, mostly vibrational)', 'Intermediate', 'Highest translational freedom'],
                ].map(([prop, s, l, g], idx) => (
                  <tr key={prop} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="py-1.5 px-3 font-semibold text-slate-900">{prop}</td>
                    <td className="py-1.5 px-3 text-slate-700">{s}</td>
                    <td className="py-1.5 px-3 text-slate-700">{l}</td>
                    <td className="py-1.5 px-3 text-slate-700">{g}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SlideFrame>
      );

    case 'temp-ke':
      return (
        <SlideFrame>
          <div className="grid grid-cols-12 gap-6 items-center h-full">
            <div className="col-span-6 space-y-3">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">{slide.title}</h2>
                <p className="text-xs text-cyan-200 mt-1">{slide.subtitle}</p>
              </div>
              <ul className="space-y-2 text-sm text-slate-200">
                <li>• Temperature measures the <strong>average translational kinetic energy</strong> of particles.</li>
                <li>• Raising temperature increases average molecular speed; cooling lowers average kinetic energy.</li>
              </ul>
              <div className="p-4 rounded-lg bg-[#0F2744] border border-amber-400/40">
                <div className="text-[11px] text-amber-300 font-semibold mb-1">
                  Enrichment Microscopic Relation (Ideal Gas)
                </div>
                <div className="font-mono text-xl font-semibold text-white mb-2">
                  KE<sub>avg</sub> = (3 / 2) k<sub>B</sub> T
                </div>
                <div className="grid grid-cols-3 gap-2 text-[11px] text-slate-300 font-mono">
                  <div>KE<sub>avg</sub>: avg energy (J)</div>
                  <div>k<sub>B</sub>: 1.38×10⁻²³ J/K</div>
                  <div>T: absolute temp (K)</div>
                </div>
                <p className="text-[11px] text-slate-400 mt-2">
                  Note: Shared to deepen physical intuition; not required for Grade 9 Matric calculations.
                </p>
              </div>
            </div>
            <div className="col-span-6 flex flex-col gap-2.5 h-full justify-center">
              <div className="h-56 rounded-lg overflow-hidden border border-slate-700">
                <ParticleCanvas mode="gas" temperatureK={slideTempK} />
              </div>
              <div className="flex items-center gap-3 bg-[#0F2744] px-3.5 py-2 rounded-lg border border-slate-700">
                <label htmlFor="slide9-temp" className="text-xs font-medium text-slate-200 whitespace-nowrap">
                  Temperature: <span className="font-mono text-amber-400">{slideTempK} K</span>
                </label>
                <input
                  id="slide9-temp"
                  type="range"
                  min={100}
                  max={600}
                  step={10}
                  value={slideTempK}
                  onChange={(e) => setSlideTempK(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </SlideFrame>
      );

    case 'heating-phase':
      return (
        <SlideFrame>
          <div className="grid grid-cols-12 gap-6 items-center h-full">
            <div className="col-span-6 space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">{slide.title}</h2>
              <p className="text-sm text-slate-600">{slide.subtitle}</p>
              <div className="space-y-2.5 text-sm text-slate-700">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <strong className="text-blue-800">Melting (Solid → Liquid):</strong> Vibrations grow so vigorous that particles break out of fixed lattice sites and begin sliding past one another.
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <strong className="text-cyan-800">Boiling (Liquid → Gas):</strong> Particles throughout the bulk liquid gain enough energy to overcome cohesive attractions and escape as vapor.
                </div>
              </div>
            </div>
            <div className="col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <HeatingCurveSvg />
            </div>
          </div>
        </SlideFrame>
      );

    case 'diffusion':
      return (
        <SlideFrame>
          <div className="grid grid-cols-12 gap-6 items-center h-full">
            <div className="col-span-6 space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">{slide.title}</h2>
              <p className="text-sm text-slate-600">{slide.subtitle}</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li><strong>Definition:</strong> Spontaneous mixing of particles from a region of <strong>higher concentration</strong> to <strong>lower concentration</strong> due to random motion.</li>
                <li><strong>Perfume in a Room:</strong> Sprayed droplets evaporate into vapor molecules that zigzag through air collisions until evenly distributed.</li>
                <li><strong>Gas vs. Liquid Rate:</strong> Gases diffuse far faster than liquids because gas molecules move faster and travel farther between collisions.</li>
              </ul>
            </div>
            <div className="col-span-6 flex flex-col gap-2">
              <div className="h-56 rounded-xl overflow-hidden border border-slate-200 bg-[#071426]">
                <ParticleCanvas mode="diffusion" temperatureK={320} />
              </div>
              <div className="flex justify-between text-xs text-slate-600 px-1">
                <span>Amber: Perfume molecules (high conc. left)</span>
                <span>Cyan: Air molecules</span>
              </div>
            </div>
          </div>
        </SlideFrame>
      );

    case 'brownian':
      return (
        <SlideFrame>
          <div className="grid grid-cols-12 gap-6 items-center h-full">
            <div className="col-span-6 space-y-3">
              <h2 className="text-2xl font-bold text-white">{slide.title}</h2>
              <p className="text-sm text-cyan-200">{slide.subtitle}</p>
              <ul className="space-y-2.5 text-sm text-slate-200">
                <li>• Observed by botanist <strong>Robert Brown (1827)</strong> using pollen grains suspended in water.</li>
                <li>• A tiny visible speck (pollen or smoke) follows an erratic, continuous <strong>zigzag path</strong>.</li>
                <li>• <strong>Why it happens:</strong> At each instant, unseen fluid molecules bombard one side slightly more than another, delivering unbalanced impacts.</li>
                <li>• <strong>Significance:</strong> Direct experimental proof that molecules are real and ceaselessly moving.</li>
              </ul>
            </div>
            <div className="col-span-6 flex flex-col gap-2">
              <div className="h-56 rounded-xl overflow-hidden border border-slate-700">
                <ParticleCanvas mode="brownian" temperatureK={330} />
              </div>
              <div className="flex justify-between text-xs text-slate-300 px-1">
                <span>Amber particle + trace: Suspended smoke/pollen grain</span>
                <span>Cyan: Invisible air/water molecules</span>
              </div>
            </div>
          </div>
        </SlideFrame>
      );

    case 'intermolecular':
      return (
        <SlideFrame>
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-slate-900">{slide.title}</h2>
            <p className="text-sm text-slate-600">{slide.subtitle}</p>
          </div>
          <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
            {[
              {
                state: 'Solid · Strong Attraction',
                force: 'Very High Cohesion',
                desc: 'Electrostatic attraction dominates over thermal kinetic energy, locking particles into rigid crystals with high melting points.',
                bar: 'w-11/12 bg-blue-700',
              },
              {
                state: 'Liquid · Moderate Attraction',
                force: 'Balanced Cohesion',
                desc: 'Forces keep molecules touching (producing surface tension and viscosity) while thermal motion allows sliding and flow.',
                bar: 'w-6/12 bg-cyan-600',
              },
              {
                state: 'Gas · Weak Attraction',
                force: 'Kinetic Energy Dominates',
                desc: 'At ordinary pressure and temperature, molecules move too fast and stay too far apart for attractions to bind them.',
                bar: 'w-1/6 bg-amber-500',
              },
            ].map((card) => (
              <div key={card.state} className="rounded-lg border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-blue-700 mb-1">{card.force}</div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{card.state}</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{card.desc}</p>
                </div>
                <div className="pt-3">
                  <div className="text-[11px] text-slate-500 mb-1">Relative Intermolecular Bond Strength</div>
                  <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div className={`h-full rounded-full ${card.bar}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SlideFrame>
      );

    case 'gas-pressure':
      return (
        <SlideFrame>
          <div className="grid grid-cols-12 gap-6 items-center h-full">
            <div className="col-span-6 space-y-3">
              <h2 className="text-2xl font-bold text-white">{slide.title}</h2>
              <p className="text-xs text-cyan-200">{slide.subtitle}</p>
              <ul className="space-y-2 text-sm text-slate-200">
                <li>• Gas molecules move randomly and bombard the inner container walls billions of times per second.</li>
                <li>• Each elastic impact reverses molecular momentum, exerting a normal force on the wall.</li>
              </ul>
              <div className="p-4 rounded-lg bg-[#0F2744] border border-cyan-500/40">
                <div className="font-mono text-2xl font-bold text-amber-400 mb-2">P = F / A</div>
                <div className="grid grid-cols-3 gap-2 text-xs text-slate-200 font-mono">
                  <div>P: Pressure (Pa)</div>
                  <div>F: Normal Force (N)</div>
                  <div>A: Wall Area (m²)</div>
                </div>
                <div className="text-[11px] text-cyan-200 mt-2 font-mono">
                  1 Pa = 1 N/m² · 1 atm ≈ 101.3 kPa
                </div>
              </div>
            </div>
            <div className="col-span-6 h-56 rounded-xl overflow-hidden border border-slate-700">
              <ParticleCanvas mode="pressure" temperatureK={340} />
            </div>
          </div>
        </SlideFrame>
      );

    case 'temp-pressure':
      return (
        <SlideFrame>
          <div className="grid grid-cols-12 gap-6 items-center h-full">
            <div className="col-span-6 space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">{slide.title}</h2>
              <p className="text-sm text-slate-600">{slide.subtitle}</p>
              <div className="p-3.5 rounded-lg bg-blue-50 border border-blue-200 text-xs md:text-sm font-medium text-blue-950">
                Increasing T → Increasing Average KE → Faster Molecules → Harder &amp; More Frequent Wall Collisions → Greater Pressure P
              </div>
              <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
                <strong>Condition:</strong> Volume (<em>V</em>) and amount of gas (<em>n</em>) must remain constant inside a rigid sealed container (Gay-Lussac / Amontons relationship).
              </p>
            </div>
            <div className="col-span-6 flex flex-col gap-2">
              <div className="h-52 rounded-xl overflow-hidden border border-slate-200">
                <ParticleCanvas mode="pressure" temperatureK={slideTempK} />
              </div>
              <div className="flex items-center gap-3 bg-slate-100 px-3 py-2 rounded-lg border border-slate-200">
                <label htmlFor="slide15-temp" className="text-xs font-semibold text-slate-800 whitespace-nowrap">
                  Rigid Tank Temp: <span className="font-mono text-blue-700">{slideTempK} K</span> · Est. P:{' '}
                  <span className="font-mono text-amber-700">{Math.round((slideTempK / 300) * 101)} kPa</span>
                </label>
                <input
                  id="slide15-temp"
                  type="range"
                  min={150}
                  max={600}
                  step={10}
                  value={slideTempK}
                  onChange={(e) => setSlideTempK(Number(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </SlideFrame>
      );

    case 'boyles-law':
      return (
        <SlideFrame>
          <div className="grid grid-cols-12 gap-5 items-center h-full">
            <div className="col-span-6 space-y-2.5">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{slide.title}</h2>
                <p className="text-xs text-slate-600">{slide.subtitle}</p>
              </div>
              <div className="p-3 rounded-lg bg-[#0A192F] text-white flex items-center justify-between">
                <div>
                  <div className="font-mono text-xl font-bold text-amber-400">P₁V₁ = P₂V₂</div>
                  <div className="text-[11px] text-cyan-200">Conditions: Fixed mass of gas, constant Temperature (T)</div>
                </div>
                <div className="text-right font-mono text-xs text-slate-300">P ∝ 1 / V</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
                <div className="font-semibold text-blue-900">Solved Matric Example (Syringe)</div>
                <div className="text-slate-700">
                  Air in a syringe has V₁ = 60 cm³ at P₁ = 100 kPa. Compressed to V₂ = 20 cm³ at constant T:
                </div>
                <div className="font-mono text-slate-900 pt-1">
                  P₂ = (P₁V₁) / V₂ = (100 × 60) / 20 = <strong className="text-blue-700">300 kPa</strong>
                </div>
              </div>
            </div>
            <div className="col-span-6 flex flex-col gap-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2">
                <BoylesLawGraph activeVolume={boyleVol} />
              </div>
              <div className="flex items-center gap-3 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                <label htmlFor="boyle-vol" className="text-xs font-semibold text-slate-800 whitespace-nowrap">
                  Syringe V: <span className="font-mono text-blue-700">{boyleVol} cm³</span>
                </label>
                <input
                  id="boyle-vol"
                  type="range"
                  min={20}
                  max={100}
                  step={5}
                  value={boyleVol}
                  onChange={(e) => setBoyleVol(Number(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </SlideFrame>
      );

    case 'charles-law':
      return (
        <SlideFrame>
          <div className="grid grid-cols-12 gap-5 items-center h-full">
            <div className="col-span-6 space-y-2.5">
              <div>
                <h2 className="text-2xl font-bold text-white">{slide.title}</h2>
                <p className="text-xs text-cyan-200">{slide.subtitle}</p>
              </div>
              <div className="p-3 rounded-lg bg-[#0F2744] border border-cyan-500/40 flex items-center justify-between">
                <div>
                  <div className="font-mono text-xl font-bold text-amber-400">V₁ / T₁ = V₂ / T₂</div>
                  <div className="text-[11px] text-slate-200">Mandatory Kelvin: T(K) = T(°C) + 273.15</div>
                </div>
                <div className="text-right font-mono text-xs text-cyan-300">P, n constant</div>
              </div>
              <div className="p-3 rounded-lg bg-[#0F2744] border border-slate-700 text-xs space-y-1 text-slate-200">
                <div className="font-semibold text-amber-300">Solved Matric Example (Balloon)</div>
                <div>
                  A balloon has V₁ = 300 cm³ at 27 °C (300.15 K). Heated at constant pressure to 127 °C (400.15 K):
                </div>
                <div className="font-mono text-white pt-1">
                  V₂ = (300 × 400.15) / 300.15 ≈ <strong className="text-cyan-300">400 cm³</strong>
                </div>
              </div>
            </div>
            <div className="col-span-6 flex flex-col gap-2">
              <div className="rounded-lg border border-slate-700 bg-[#0F2744] p-2">
                <CharlesLawGraph activeTempK={charlesTemp} dark />
              </div>
              <div className="flex items-center gap-3 bg-[#0F2744] px-3 py-1.5 rounded-lg border border-slate-700">
                <label htmlFor="charles-temp" className="text-xs font-semibold text-slate-200 whitespace-nowrap">
                  Balloon T: <span className="font-mono text-amber-400">{charlesTemp} K</span>
                </label>
                <input
                  id="charles-temp"
                  type="range"
                  min={200}
                  max={500}
                  step={10}
                  value={charlesTemp}
                  onChange={(e) => setCharlesTemp(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </SlideFrame>
      );

    case 'applications':
      return (
        <SlideFrame>
          <div className="mb-3">
            <h2 className="text-2xl font-bold text-slate-900">{slide.title}</h2>
            <p className="text-xs text-slate-600">{slide.subtitle}</p>
          </div>
          <div className="grid grid-cols-3 gap-3 flex-1 min-h-0">
            <div className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex flex-col">
              <div className="h-24 overflow-hidden">
                <SlideImage
                  src={GENERATED_IMAGES.tyrePressure}
                  alt="Precision tyre pressure gauge on vehicle wheel"
                  title="Vehicle Tyre Pressure"
                  className="w-full h-full"
                />
              </div>
              <div className="p-2.5">
                <div className="text-xs font-bold text-slate-900">1. Vehicle Tyres</div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Highway friction warms trapped air, increasing molecular speed and tyre pressure.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex flex-col">
              <div className="h-24 overflow-hidden">
                <SlideImage
                  src={GENERATED_IMAGES.hotAirBalloon}
                  alt="Royal blue and gold hot air balloon heated by burner flame"
                  title="Hot-Air Balloon"
                  className="w-full h-full"
                />
              </div>
              <div className="p-2.5">
                <div className="text-xs font-bold text-slate-900">2. Hot-Air Balloons</div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Heating expands air (Charles&apos;s Law), lowering internal density so buoyant lift exceeds weight.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex flex-col">
              <div className="h-24 overflow-hidden">
                <SlideImage
                  src={GENERATED_IMAGES.perfumeMystery}
                  alt="Perfume vapor mist dispersing in air"
                  title="Perfume Diffusion"
                  className="w-full h-full"
                />
              </div>
              <div className="p-2.5">
                <div className="text-xs font-bold text-slate-900">3. Perfume Diffusion</div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Random gas collisions distribute aromatic molecules across rooms without wind.
                </p>
              </div>
            </div>

            {[
              ['4. Medical Syringes', 'Pulling the plunger increases barrel volume, lowering pressure below atmospheric pressure (Boyle\'s Law) so fluid flows in.'],
              ['5. Refrigeration & HVAC', 'Compressing and expanding refrigerant gases transfers latent heat during rapid evaporation and condensation cycles.'],
              ['6. CNG & Oxygen Cylinders', 'High pressure compresses vast numbers of widely spaced gas molecules into compact steel tanks.'],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-lg border border-slate-200 bg-white p-3 flex flex-col justify-center">
                <div className="text-xs font-bold text-blue-900">{title}</div>
                <p className="text-[11px] text-slate-600 mt-1 leading-snug">{desc}</p>
              </div>
            ))}
          </div>
        </SlideFrame>
      );

    case 'misconceptions':
      return (
        <SlideFrame>
          <div className="mb-3">
            <h2 className="text-2xl font-bold text-white">{slide.title}</h2>
            <p className="text-xs text-cyan-200">{slide.subtitle}</p>
          </div>
          <div className="space-y-2">
            {[
              ['Particles in solids do not move at all.', 'Solid particles vibrate continuously about fixed equilibrium positions.'],
              ['Molecules stop moving completely when cooled.', 'Average kinetic energy decreases on cooling, but motion persists at all ordinary temperatures.'],
              ['Gas molecules themselves swell up when heated.', 'Particle diameter stays constant; only molecular speed and average interparticle spacing increase.'],
              ['All matter is composed of identical molecules.', 'Different substances consist of distinct atoms/molecules with unique masses and forces.'],
              ['Temperature and heat are identical quantities.', 'Temperature tracks average particle KE (K); heat is energy transferred (J) due to a ΔT.'],
            ].map(([myth, truth], i) => (
              <div key={i} className="grid grid-cols-12 gap-3 items-center px-3.5 py-2 rounded-lg bg-[#0F2744] border border-slate-700/80 text-xs">
                <div className="col-span-5 text-rose-300 font-medium">
                  <span className="font-mono mr-1.5">Myth:</span>
                  {myth}
                </div>
                <div className="col-span-7 text-cyan-100">
                  <span className="font-mono text-amber-400 font-semibold mr-1.5">Physics:</span>
                  {truth}
                </div>
              </div>
            ))}
          </div>
        </SlideFrame>
      );

    case 'challenge-questions':
      return (
        <SlideFrame>
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{slide.title}</h2>
              <p className="text-xs text-slate-600">{slide.subtitle}</p>
            </div>
            {onJumpToSlide && (
              <button
                type="button"
                onClick={() => onJumpToSlide(21)}
                className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
              >
                Go to Answer Reveal →
              </button>
            )}
          </div>
          <div className="space-y-2.5">
            {CONCEPTUAL_CHALLENGES.map((q) => (
              <div
                key={q.id}
                className="flex items-center gap-3.5 px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200"
              >
                <span className="font-mono text-sm font-bold text-blue-700">0{q.id}</span>
                <p className="text-sm font-medium text-slate-900">{q.question}</p>
              </div>
            ))}
          </div>
        </SlideFrame>
      );

    case 'challenge-answers':
      return (
        <SlideFrame>
          <div className="mb-2.5">
            <h2 className="text-2xl font-bold text-slate-900">{slide.title}</h2>
            <p className="text-xs text-slate-600">{slide.subtitle}</p>
          </div>
          <div className="space-y-2">
            {CONCEPTUAL_CHALLENGES.map((q) => (
              <div key={q.id} className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between text-xs font-semibold text-blue-900 mb-0.5">
                  <span>0{q.id}. {q.question}</span>
                  <span className="font-mono text-[11px] text-amber-700 shrink-0 ml-2">{q.keyMechanism}</span>
                </div>
                <p className="text-xs text-slate-700 leading-snug">{q.answer}</p>
              </div>
            ))}
          </div>
        </SlideFrame>
      );

    case 'practice-questions':
      return (
        <SlideFrame>
          <div className="flex items-start justify-between gap-4 mb-2.5">
            <div>
              <h2 className="text-2xl font-bold text-white">{slide.title}</h2>
              <p className="text-xs text-cyan-200">{slide.subtitle}</p>
            </div>
            {onJumpToSlide && (
              <button
                type="button"
                onClick={() => onJumpToSlide(23)}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
              >
                View Worked Key →
              </button>
            )}
          </div>
          <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
            <div className="col-span-6 space-y-2.5">
              {PRACTICE_MCQS.map((mcq, mIdx) => {
                const picked = mcqAnswers[mcq.id];
                return (
                  <div key={mcq.id} className="p-3 rounded-lg bg-[#0F2744] border border-slate-700 text-xs space-y-1.5">
                    <div className="font-semibold text-white">
                      MCQ {mIdx + 1}: {mcq.question}
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {mcq.options.map((opt, oIdx) => {
                        const isPicked = picked === oIdx;
                        const isCorrect = oIdx === mcq.correctIndex;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => setMcqAnswers((prev) => ({ ...prev, [mcq.id]: oIdx }))}
                            className={`text-left px-2.5 py-1 rounded border transition-colors ${
                              picked !== undefined
                                ? isCorrect
                                  ? 'bg-emerald-950/60 border-emerald-400 text-emerald-200'
                                  : isPicked
                                  ? 'bg-rose-950/60 border-rose-400 text-rose-200'
                                  : 'bg-slate-900/40 border-slate-700 text-slate-300'
                                : 'bg-slate-900/40 border-slate-700 text-slate-200 hover:border-cyan-400'
                            }`}
                          >
                            {String.fromCharCode(65 + oIdx)}. {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="col-span-6 space-y-2.5 text-xs">
              <div className="p-3 rounded-lg bg-[#0F2744] border border-slate-700 text-slate-200">
                <div className="font-semibold text-cyan-300 mb-1">Conceptual Prompts</div>
                <p>1. Explain why liquid water takes the shape of a beaker while maintaining fixed volume.</p>
                <p className="mt-1">2. Distinguish between average kinetic energy (temperature) and thermal energy transferred (heat).</p>
              </div>
              {WORKED_PROBLEMS.map((wp) => (
                <div key={wp.id} className="p-3 rounded-lg bg-[#0F2744] border border-amber-400/35 text-slate-200">
                  <div className="font-semibold text-amber-300 mb-0.5">{wp.category}</div>
                  <p className="leading-snug">{wp.prompt}</p>
                </div>
              ))}
            </div>
          </div>
        </SlideFrame>
      );

    case 'practice-answers':
      return (
        <SlideFrame>
          <div className="mb-2.5">
            <h2 className="text-2xl font-bold text-slate-900">{slide.title}</h2>
            <p className="text-xs text-slate-600">{slide.subtitle}</p>
          </div>
          <div className="grid grid-cols-12 gap-4 flex-1 min-h-0 text-xs">
            <div className="col-span-5 space-y-2">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="font-bold text-blue-900 mb-1">MCQ Key</div>
                <p><strong>MCQ 1 → B:</strong> Solid particles vibrate continuously about fixed mean positions.</p>
                <p className="mt-1"><strong>MCQ 2 → C:</strong> At constant T, quartering V quadruples collision rate (4× P).</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="font-bold text-blue-900 mb-1">Conceptual Key</div>
                <p><strong>1.</strong> Liquid molecules are close (fixed volume) yet slide freely (variable shape).</p>
                <p className="mt-1"><strong>2.</strong> Temperature reflects average particle KE; heat is energy transferred across a ΔT.</p>
              </div>
            </div>
            <div className="col-span-7 space-y-2">
              {WORKED_PROBLEMS.map((wp) => (
                <div key={wp.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900">{wp.category}</span>
                    <span className="font-mono font-bold text-blue-700 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {wp.finalAnswer}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-slate-600 mb-1">
                    Given: {wp.given.join(' · ')}
                  </div>
                  <div className="font-mono text-[11px] text-slate-800 space-y-0.5 bg-white p-2 rounded border border-slate-200">
                    {wp.steps.map((s, idx) => (
                      <div key={idx}>{s}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SlideFrame>
      );

    case 'summary':
      return (
        <SlideFrame>
          <div className="space-y-3">
            <div>
              <h2 className="text-2xl font-bold text-white">{slide.title}</h2>
              <p className="text-xs text-cyan-200">{slide.subtitle}</p>
            </div>
            <div className="rounded-xl bg-[#071426] border border-slate-700/80 p-3">
              <ConceptMapSvg />
            </div>
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-8 p-3.5 rounded-lg bg-[#0F2744] border border-amber-400/40">
                <p className="text-sm font-medium text-amber-200 italic leading-snug">
                  &ldquo;To understand matter, do not just look at what it is made of. Understand how its particles move, interact and transfer energy.&rdquo;
                </p>
              </div>
              <div className="col-span-4 text-[10.5px] text-slate-300 space-y-0.5 leading-tight">
                <div className="font-semibold text-white">References</div>
                <div>• Punjab &amp; Federal Board Physics Grade 9</div>
                <div>• PhET Interactive Simulations (CU Boulder)</div>
                <div>• OpenStax College Physics Ch. 13</div>
              </div>
            </div>
          </div>
        </SlideFrame>
      );
  }
};
