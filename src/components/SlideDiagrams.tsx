import React from 'react';

export const BoylesLawGraph: React.FC<{ activeVolume?: number; dark?: boolean }> = ({
  activeVolume = 60,
  dark = false,
}) => {
  // P * V = 6000 (kPa * cm^3), V in [15, 100]
  const pts: string[] = [];
  const xMin = 48;
  const xMax = 300;
  const yTop = 26;
  const yBot = 178;

  const toX = (v: number) => xMin + ((v - 10) / 95) * (xMax - xMin);
  const toY = (p: number) => yBot - (Math.min(420, p) / 420) * (yBot - yTop);

  for (let v = 16; v <= 100; v += 2) {
    const p = 6000 / v;
    pts.push(`${toX(v).toFixed(1)},${toY(p).toFixed(1)}`);
  }

  const activeP = 6000 / Math.max(15, activeVolume);
  const ax = toX(activeVolume);
  const ay = toY(activeP);

  const axisColor = dark ? '#64748B' : '#475569';
  const labelColor = dark ? '#CBD5E1' : '#334155';
  const gridColor = dark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)';

  return (
    <svg viewBox="0 0 330 210" className="w-full h-auto" role="img" aria-label="Boyle's Law Pressure versus Volume inverse curve">
      {[100, 200, 300, 400].map((p) => (
        <line key={p} x1={xMin} y1={toY(p)} x2={xMax} y2={toY(p)} stroke={gridColor} strokeWidth="1" />
      ))}
      {[20, 40, 60, 80, 100].map((v) => (
        <line key={v} x1={toX(v)} y1={yTop} x2={toX(v)} y2={yBot} stroke={gridColor} strokeWidth="1" />
      ))}

      {/* Axes */}
      <line x1={xMin} y1={yTop - 6} x2={xMin} y2={yBot} stroke={axisColor} strokeWidth="1.8" />
      <line x1={xMin} y1={yBot} x2={xMax + 8} y2={yBot} stroke={axisColor} strokeWidth="1.8" />

      {/* Hyperbola */}
      <polyline fill="none" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" points={pts.join(' ')} />

      {/* Reference dashed lines */}
      <line x1={xMin} y1={ay} x2={ax} y2={ay} stroke="#F59E0B" strokeWidth="1.3" strokeDasharray="4 3" />
      <line x1={ax} y1={ay} x2={ax} y2={yBot} stroke="#F59E0B" strokeWidth="1.3" strokeDasharray="4 3" />

      {/* Active Marker */}
      <circle cx={ax} cy={ay} r="5.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
      <text x={Math.min(ax + 8, 210)} y={Math.max(ay - 8, 22)} fill="#F59E0B" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
        ({activeVolume} cm³, {Math.round(activeP)} kPa)
      </text>

      {/* Axis labels */}
      <text x="174" y="203" textAnchor="middle" fill={labelColor} fontSize="11" fontWeight="600">
        Volume V (cm³)
      </text>
      <text
        x="15"
        y="102"
        textAnchor="middle"
        fill={labelColor}
        fontSize="11"
        fontWeight="600"
        transform="rotate(-90 15 102)"
      >
        Pressure P (kPa)
      </text>

      {/* Tick numbers */}
      {[20, 60, 100].map((v) => (
        <text key={v} x={toX(v)} y={yBot + 13} textAnchor="middle" fill={labelColor} fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          {v}
        </text>
      ))}
      {[100, 200, 300, 400].map((p) => (
        <text key={p} x={xMin - 6} y={toY(p) + 3} textAnchor="end" fill={labelColor} fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          {p}
        </text>
      ))}
    </svg>
  );
};

export const CharlesLawGraph: React.FC<{ activeTempK?: number; dark?: boolean }> = ({
  activeTempK = 350,
  dark = true,
}) => {
  // V = k * T, with V = 300 cm^3 at 300 K => V = T cm^3
  const xMin = 48;
  const xMax = 300;
  const yTop = 26;
  const yBot = 178;

  const toX = (t: number) => xMin + (t / 550) * (xMax - xMin);
  const toY = (v: number) => yBot - (v / 550) * (yBot - yTop);

  const axisColor = dark ? '#64748B' : '#475569';
  const labelColor = dark ? '#CBD5E1' : '#334155';
  const gridColor = dark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)';

  const curV = activeTempK;
  const ax = toX(activeTempK);
  const ay = toY(curV);

  return (
    <svg viewBox="0 0 330 210" className="w-full h-auto" role="img" aria-label="Charles's Law Volume versus Absolute Kelvin Temperature linear graph">
      {[100, 200, 300, 400, 500].map((v) => (
        <line key={v} x1={xMin} y1={toY(v)} x2={xMax} y2={toY(v)} stroke={gridColor} strokeWidth="1" />
      ))}
      {[100, 200, 300, 400, 500].map((t) => (
        <line key={t} x1={toX(t)} y1={yTop} x2={toX(t)} y2={yBot} stroke={gridColor} strokeWidth="1" />
      ))}

      {/* Axes */}
      <line x1={xMin} y1={yTop - 6} x2={xMin} y2={yBot} stroke={axisColor} strokeWidth="1.8" />
      <line x1={xMin} y1={yBot} x2={xMax + 8} y2={yBot} stroke={axisColor} strokeWidth="1.8" />

      {/* Extrapolation to 0 K */}
      <line
        x1={toX(0)}
        y1={toY(0)}
        x2={toX(180)}
        y2={toY(180)}
        stroke="#38BDF8"
        strokeWidth="2.2"
        strokeDasharray="5 4"
      />
      {/* Experimental gas line */}
      <line x1={toX(180)} y1={toY(180)} x2={toX(500)} y2={toY(500)} stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />

      {/* Active Marker */}
      <line x1={xMin} y1={ay} x2={ax} y2={ay} stroke="#F59E0B" strokeWidth="1.3" strokeDasharray="4 3" />
      <line x1={ax} y1={ay} x2={ax} y2={yBot} stroke="#F59E0B" strokeWidth="1.3" strokeDasharray="4 3" />
      <circle cx={ax} cy={ay} r="5.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
      <text x={Math.min(ax + 8, 195)} y={Math.max(ay - 10, 22)} fill="#F59E0B" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
        ({Math.round(activeTempK)} K, {Math.round(curV)} cm³)
      </text>

      <text x={toX(20)} y={yBot - 8} fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
        0 K (-273.15 °C)
      </text>

      <text x="174" y="203" textAnchor="middle" fill={labelColor} fontSize="11" fontWeight="600">
        Absolute Temperature T (K)
      </text>
      <text
        x="15"
        y="102"
        textAnchor="middle"
        fill={labelColor}
        fontSize="11"
        fontWeight="600"
        transform="rotate(-90 15 102)"
      >
        Volume V (cm³)
      </text>

      {[100, 300, 500].map((t) => (
        <text key={t} x={toX(t)} y={yBot + 13} textAnchor="middle" fill={labelColor} fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          {t}
        </text>
      ))}
      {[100, 300, 500].map((v) => (
        <text key={v} x={xMin - 6} y={toY(v) + 3} textAnchor="end" fill={labelColor} fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          {v}
        </text>
      ))}
    </svg>
  );
};

export const HeatingCurveSvg: React.FC = () => {
  return (
    <svg viewBox="0 0 420 225" className="w-full h-auto" role="img" aria-label="Heating curve showing Solid, Melting plateau, Liquid, Boiling plateau, and Gas">
      <line x1="48" y1="20" x2="48" y2="188" stroke="#475569" strokeWidth="1.8" />
      <line x1="48" y1="188" x2="400" y2="188" stroke="#475569" strokeWidth="1.8" />

      {/* Curve */}
      <polyline
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="3.2"
        strokeLinejoin="round"
        points="60,172 115,132 185,132 250,74 325,74 385,30"
      />

      {/* Plateaus highlighted */}
      <line x1="115" y1="132" x2="185" y2="132" stroke="#F59E0B" strokeWidth="4" />
      <line x1="250" y1="74" x2="325" y2="74" stroke="#06B6D4" strokeWidth="4" />

      {/* Phase Labels */}
      <text x="82" y="148" fill="#1E3A8A" fontSize="10.5" fontWeight="700">Solid</text>
      <text x="150" y="122" textAnchor="middle" fill="#B45309" fontSize="10.5" fontWeight="700">Melting (T const.)</text>
      <text x="208" y="103" fill="#1E3A8A" fontSize="10.5" fontWeight="700">Liquid</text>
      <text x="287" y="64" textAnchor="middle" fill="#0E7490" fontSize="10.5" fontWeight="700">Boiling (T const.)</text>
      <text x="360" y="54" fill="#1E3A8A" fontSize="10.5" fontWeight="700">Gas</text>

      {/* Axis labels */}
      <text x="224" y="210" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600">
        Heat Energy Added (Q)
      </text>
      <text x="16" y="104" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600" transform="rotate(-90 16 104)">
        Temperature (T)
      </text>
    </svg>
  );
};

export const ConceptMapSvg: React.FC = () => {
  const nodes = [
    { label: 'Matter', sub: 'Mass + Volume', x: 55, y: 50, accent: '#38BDF8' },
    { label: 'Particles', sub: 'Atoms & Molecules', x: 195, y: 50, accent: '#38BDF8' },
    { label: 'Random Motion', sub: 'Diffusion & Brownian', x: 340, y: 50, accent: '#06B6D4' },
    { label: 'Kinetic Energy', sub: 'Vibrational + Transl.', x: 485, y: 50, accent: '#F59E0B' },
    { label: 'Temperature', sub: 'Absolute Scale (K)', x: 485, y: 155, accent: '#F59E0B' },
    { label: 'Diffusion', sub: 'High -> Low Conc.', x: 340, y: 155, accent: '#06B6D4' },
    { label: 'Gas Pressure', sub: 'P = F / A (Collisions)', x: 195, y: 155, accent: '#38BDF8' },
    { label: 'Gas Laws', sub: "Boyle's & Charles's", x: 55, y: 155, accent: '#F59E0B' },
  ];

  return (
    <svg viewBox="0 0 600 220" className="w-full h-auto" role="img" aria-label="Concept map connecting Matter to Gas Laws">
      {/* Connectors */}
      <path
        d="M 110 74 H 540 M 540 74 V 179 M 540 179 H 110"
        fill="none"
        stroke="rgba(56,189,248,0.35)"
        strokeWidth="2"
      />
      {/* Top row arrows */}
      {[135, 275, 420].map((x) => (
        <polygon key={`t-${x}`} points={`${x},74 ${x - 7},69 ${x - 7},79`} fill="#38BDF8" />
      ))}
      {/* Down arrow */}
      <polygon points="540,130 535,122 545,122" fill="#F59E0B" />
      {/* Bottom row left arrows */}
      {[420, 275, 135].map((x) => (
        <polygon key={`b-${x}`} points={`${x - 7},179 ${x},174 ${x},184`} fill="#F59E0B" />
      ))}

      {nodes.map((n) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y={n.y}
            width="112"
            height="48"
            rx="8"
            fill="#0F2744"
            stroke={n.accent}
            strokeWidth="1.5"
          />
          <text
            x={n.x + 56}
            y={n.y + 21}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="Outfit, sans-serif"
          >
            {n.label}
          </text>
          <text
            x={n.x + 56}
            y={n.y + 37}
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="9"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  );
};
