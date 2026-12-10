import PptxGenJS from 'pptxgenjs';
import {
  SLIDES,
  GENERATED_IMAGES,
  CONCEPTUAL_CHALLENGES,
  PRACTICE_MCQS,
  WORKED_PROBLEMS,
} from '../data/slidesData';

const NAVY = '0A192F';
const NAVY_CARD = '0F2744';
const ROYAL = '1D4ED8';
const CYAN = '06B6D4';
const CYAN_LIGHT = '38BDF8';
const GOLD = 'F59E0B';
const WHITE = 'FFFFFF';
const OFF_WHITE = 'F8FAFC';
const SLATE_900 = '0F172A';
const SLATE_600 = '475569';
const BORDER_LIGHT = 'CBD5E1';

async function fetchImageAsDataUri(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

function addSlideChrome(
  pptx: PptxGenJS,
  s: PptxGenJS.Slide,
  section: string,
  label: string,
  title: string,
  subtitle: string | undefined,
  dark: boolean
) {
  s.background = { color: dark ? NAVY : WHITE };

  // Header strip
  s.addText(`${section}  ·  Grade 9 Matric Physics`, {
    x: 0.6,
    y: 0.28,
    w: 6.5,
    h: 0.3,
    fontFace: 'Outfit',
    fontSize: 10,
    bold: true,
    color: dark ? CYAN_LIGHT : ROYAL,
  });
  s.addText(`Slide ${label} / 22`, {
    x: 7.5,
    y: 0.28,
    w: 1.9,
    h: 0.3,
    fontFace: 'IBM Plex Mono',
    fontSize: 10,
    align: 'right',
    color: dark ? '94A3B8' : SLATE_600,
  });

  // Top hairline divider
  s.addShape(pptx.ShapeType.line, {
    x: 0.6,
    y: 0.6,
    w: 8.8,
    h: 0,
    line: { color: dark ? '1E3A5F' : BORDER_LIGHT, width: 0.75 },
  });

  // Title & Subtitle
  s.addText(title, {
    x: 0.6,
    y: 0.72,
    w: 8.8,
    h: 0.48,
    fontFace: 'Outfit',
    fontSize: 22,
    bold: true,
    color: dark ? WHITE : SLATE_900,
  });

  if (subtitle) {
    s.addText(subtitle, {
      x: 0.6,
      y: 1.18,
      w: 8.8,
      h: 0.3,
      fontFace: 'Plus Jakarta Sans',
      fontSize: 11.5,
      color: dark ? 'BAE6FD' : SLATE_600,
    });
  }

  // Footer
  s.addShape(pptx.ShapeType.line, {
    x: 0.6,
    y: 5.18,
    w: 8.8,
    h: 0,
    line: { color: dark ? '1E3A5F' : BORDER_LIGHT, width: 0.75 },
  });
  s.addText('Kinetic Molecular Theory of Matter  |  Particle Model & Gas Laws', {
    x: 0.6,
    y: 5.24,
    w: 8.8,
    h: 0.25,
    fontFace: 'Plus Jakarta Sans',
    fontSize: 9,
    color: dark ? '94A3B8' : SLATE_600,
  });
}

function drawParticlesBox(
  pptx: PptxGenJS,
  s: PptxGenJS.Slide,
  mode: 'solid' | 'liquid' | 'gas',
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number
) {
  s.addShape(pptx.ShapeType.roundRect, {
    x: boxX,
    y: boxY,
    w: boxW,
    h: boxH,
    rectRadius: 0.08,
    fill: { color: '071426' },
    line: { color: '334155', width: 1.2 },
  });

  if (mode === 'solid') {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 5; c++) {
        s.addShape(pptx.ShapeType.ellipse, {
          x: boxX + 0.55 + c * 0.56,
          y: boxY + 0.42 + r * 0.52,
          w: 0.34,
          h: 0.34,
          fill: { color: CYAN_LIGHT },
          line: { color: WHITE, width: 0.6 },
        });
      }
    }
    s.addText('Ordered lattice · Continuous vibration about fixed sites', {
      x: boxX + 0.15,
      y: boxY + boxH - 0.36,
      w: boxW - 0.3,
      h: 0.25,
      fontFace: 'IBM Plex Mono',
      fontSize: 8.5,
      align: 'center',
      color: 'CBD5E1',
    });
  } else if (mode === 'liquid') {
    const coords = [
      [0.45, 1.35], [0.95, 1.48], [1.45, 1.32], [1.95, 1.5], [2.45, 1.34], [2.95, 1.46],
      [0.65, 1.82], [1.18, 1.9], [1.7, 1.78], [2.22, 1.92], [2.74, 1.82],
      [0.5, 2.25], [1.05, 2.3], [1.58, 2.22], [2.1, 2.31], [2.65, 2.24], [3.15, 2.15],
    ];
    coords.forEach(([dx, dy]) => {
      s.addShape(pptx.ShapeType.ellipse, {
        x: boxX + dx,
        y: boxY + dy,
        w: 0.32,
        h: 0.32,
        fill: { color: CYAN },
        line: { color: WHITE, width: 0.6 },
      });
    });
    s.addText('Close packing · Particles slide freely past neighbors', {
      x: boxX + 0.15,
      y: boxY + boxH - 0.36,
      w: boxW - 0.3,
      h: 0.25,
      fontFace: 'IBM Plex Mono',
      fontSize: 8.5,
      align: 'center',
      color: 'CBD5E1',
    });
  } else {
    const gasPts = [
      [0.55, 0.55], [1.95, 0.45], [3.05, 0.72],
      [1.15, 1.25], [2.5, 1.55], [0.65, 2.05],
      [1.75, 2.25], [3.0, 2.1],
    ];
    gasPts.forEach(([dx, dy], idx) => {
      s.addShape(pptx.ShapeType.ellipse, {
        x: boxX + dx,
        y: boxY + dy,
        w: 0.22,
        h: 0.22,
        fill: { color: CYAN_LIGHT },
        line: { color: WHITE, width: 0.5 },
      });
      s.addShape(pptx.ShapeType.rightArrow, {
        x: boxX + dx + (idx % 2 === 0 ? 0.24 : -0.35),
        y: boxY + dy + 0.05,
        w: 0.28,
        h: 0.1,
        fill: { color: GOLD },
      });
    });
    s.addText('Wide spacing · Rapid random motion & collisions', {
      x: boxX + 0.15,
      y: boxY + boxH - 0.36,
      w: boxW - 0.3,
      h: 0.25,
      fontFace: 'IBM Plex Mono',
      fontSize: 8.5,
      align: 'center',
      color: GOLD,
    });
  }
}

export async function exportPresentationPptx(): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'Kinetic Theory Lecture Studio';
  pptx.subject = 'Kinetic Molecular Theory of Matter — Grade 9 Matric Physics';
  pptx.title = 'Kinetic Molecular Theory of Matter';

  const [heroImg, perfumeImg, sugarImg, balloonImg, tyreImg] = await Promise.all([
    fetchImageAsDataUri(GENERATED_IMAGES.heroMolecules),
    fetchImageAsDataUri(GENERATED_IMAGES.perfumeMystery),
    fetchImageAsDataUri(GENERATED_IMAGES.sugarDissolving),
    fetchImageAsDataUri(GENERATED_IMAGES.hotAirBalloon),
    fetchImageAsDataUri(GENERATED_IMAGES.tyrePressure),
  ]);

  // SLIDE 1: Title
  {
    const meta = SLIDES[0];
    const s = pptx.addSlide();
    s.background = { color: '071324' };
    if (heroImg) {
      s.addImage({ data: heroImg, x: 4.3, y: 0.4, w: 5.3, h: 4.8, transparency: 15 });
    }
    s.addText('Grade 9 Matric Physics · Teaching Demonstration', {
      x: 0.7,
      y: 0.85,
      w: 5.5,
      h: 0.3,
      fontFace: 'Outfit',
      fontSize: 12,
      bold: true,
      color: GOLD,
    });
    s.addText(meta.title, {
      x: 0.7,
      y: 1.45,
      w: 5.6,
      h: 1.5,
      fontFace: 'Outfit',
      fontSize: 34,
      bold: true,
      color: WHITE,
    });
    s.addText(meta.subtitle || '', {
      x: 0.7,
      y: 3.05,
      w: 5.2,
      h: 0.75,
      fontFace: 'Plus Jakarta Sans',
      fontSize: 15,
      color: 'CBD5E1',
    });
    s.addText('From Solid Lattices to Gas Laws  ·  Interactive Models & Worked Numericals', {
      x: 0.7,
      y: 4.85,
      w: 8.6,
      h: 0.3,
      fontFace: 'Plus Jakarta Sans',
      fontSize: 10,
      color: CYAN_LIGHT,
    });
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 2: Mystery
  {
    const meta = SLIDES[1];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, false);

    const cards = [
      {
        img: perfumeImg,
        q: '1. Why does perfume spread across an entire room?',
        clue: 'No wind pushed it—invisible vapor molecules zigzag randomly through air collisions.',
      },
      {
        img: sugarImg,
        q: '2. Why does sugar dissolve in water without stirring?',
        clue: 'Moving water molecules strike crystal sugar and pull molecules into empty spaces.',
      },
      {
        img: null,
        q: '3. Why does a gas fill its entire container?',
        clue: 'Weak intermolecular forces and fast random motion let gas expand to every wall.',
      },
    ];

    cards.forEach((c, idx) => {
      const cx = 0.6 + idx * 3.0;
      s.addShape(pptx.ShapeType.roundRect, {
        x: cx,
        y: 1.65,
        w: 2.8,
        h: 3.3,
        rectRadius: 0.08,
        fill: { color: OFF_WHITE },
        line: { color: BORDER_LIGHT, width: 1 },
      });
      if (c.img) {
        s.addImage({ data: c.img, x: cx + 0.1, y: 1.75, w: 2.6, h: 1.55 });
      } else {
        drawParticlesBox(pptx, s, 'gas', cx + 0.1, 1.75, 2.6, 1.55);
      }
      s.addText(c.q, {
        x: cx + 0.12,
        y: 3.4,
        w: 2.56,
        h: 0.65,
        fontFace: 'Outfit',
        fontSize: 11.5,
        bold: true,
        color: SLATE_900,
      });
      s.addText(c.clue, {
        x: cx + 0.12,
        y: 4.1,
        w: 2.56,
        h: 0.75,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 9.5,
        color: SLATE_600,
      });
    });
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 3: What is Matter?
  {
    const meta = SLIDES[2];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, false);
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y: 1.7,
      w: 5.0,
      h: 0.8,
      rectRadius: 0.06,
      fill: { color: 'EFF6FF' },
      line: { color: 'BFDBFE', width: 1 },
    });
    s.addText('Definition: Matter is anything that has mass and occupies space (volume).', {
      x: 0.75,
      y: 1.82,
      w: 4.7,
      h: 0.55,
      fontFace: 'Plus Jakarta Sans',
      fontSize: 12,
      bold: true,
      color: '1E3A8A',
    });
    s.addText(
      [
        { text: '• All matter consists of extremely small discrete particles.\n', options: { breakLine: true } },
        { text: '• Particles may be single atoms (He, Ne) or bonded molecules (H₂O, O₂).\n', options: { breakLine: true } },
        { text: '• Even seemingly still solids and liquids have particles in constant motion.', options: {} },
      ],
      {
        x: 0.6,
        y: 2.7,
        w: 5.0,
        h: 2.1,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 12.5,
        color: SLATE_900,
        paraSpaceAfter: 8,
      }
    );
    drawParticlesBox(pptx, s, 'liquid', 5.85, 1.7, 3.55, 3.15);
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 4: Fundamental Idea of KMT
  {
    const meta = SLIDES[3];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, true);
    const postulates = [
      '01. All matter consists of tiny particles (atoms or molecules).',
      '02. Particles are in continuous random motion (ink in water, dust in air).',
      '03. There are spaces between particles (alcohol + water volume contraction).',
      '04. Particles exert attractive and repulsive forces on one another.',
      '05. Average kinetic energy increases with absolute temperature.',
    ];
    postulates.forEach((p, idx) => {
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.6,
        y: 1.65 + idx * 0.66,
        w: 5.7,
        h: 0.56,
        rectRadius: 0.05,
        fill: { color: NAVY_CARD },
        line: { color: '1E3A5F', width: 0.8 },
      });
      s.addText(p, {
        x: 0.75,
        y: 1.73 + idx * 0.66,
        w: 5.4,
        h: 0.4,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 11,
        color: WHITE,
      });
    });

    s.addShape(pptx.ShapeType.roundRect, {
      x: 6.5,
      y: 1.65,
      w: 2.9,
      h: 3.22,
      rectRadius: 0.08,
      fill: { color: '132F54' },
      line: { color: CYAN, width: 1 },
    });
    s.addText('General KMT vs. Ideal Gas', {
      x: 6.65,
      y: 1.8,
      w: 2.6,
      h: 0.4,
      fontFace: 'Outfit',
      fontSize: 13,
      bold: true,
      color: GOLD,
    });
    s.addText(
      'Real solids, liquids, and gases have finite particle size and intermolecular forces.\n\nThe Ideal Gas Model simplifies gases to point particles with zero attraction between elastic collisions.',
      {
        x: 6.65,
        y: 2.3,
        w: 2.6,
        h: 2.4,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 10.5,
        color: 'E2E8F0',
      }
    );
    s.addNotes(meta.speakerNotes);
  }

  // SLIDES 5, 6, 7: Solid, Liquid, Gas
  const stateConfigs: Array<{ idx: number; mode: 'solid' | 'liquid' | 'gas'; dark: boolean; bullets: string[] }> = [
    {
      idx: 4,
      mode: 'solid',
      dark: false,
      bullets: [
        'Particles are closely packed in an ordered crystal lattice.',
        'Strong intermolecular attractions keep particles in fixed mean positions.',
        'Particles continuously vibrate—they are never completely motionless.',
        'Solids possess definite shape, definite volume, and negligible compressibility.',
      ],
    },
    {
      idx: 5,
      mode: 'liquid',
      dark: false,
      bullets: [
        'Particles remain close together with very small interparticle spaces.',
        'Intermolecular forces are weaker than in typical solids.',
        'Particles roll and slide past neighbors, allowing liquids to flow.',
        'Liquids have definite volume, take the shape of their container, and resist compression.',
      ],
    },
    {
      idx: 6,
      mode: 'gas',
      dark: true,
      bullets: [
        'Gas particles are widely separated compared to their own diameter.',
        'Molecules move rapidly and randomly in straight lines between collisions.',
        'Intermolecular forces are weak/negligible under ordinary conditions.',
        'Gases have neither definite shape nor definite volume and are highly compressible.',
      ],
    },
  ];
  stateConfigs.forEach((cfg) => {
    const meta = SLIDES[cfg.idx];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, cfg.dark);
    s.addText(
      cfg.bullets.map((b, bi) => ({
        text: `• ${b}${bi < cfg.bullets.length - 1 ? '\n' : ''}`,
        options: { breakLine: bi < cfg.bullets.length - 1 },
      })),
      {
        x: 0.6,
        y: 1.75,
        w: 4.8,
        h: 3.1,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 12.5,
        color: cfg.dark ? WHITE : SLATE_900,
        paraSpaceAfter: 10,
      }
    );
    drawParticlesBox(pptx, s, cfg.mode, 5.65, 1.7, 3.75, 3.15);
    s.addNotes(meta.speakerNotes);
  });

  // SLIDE 8: Comparison Table
  {
    const meta = SLIDES[7];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, false);
    const rows: PptxGenJS.TableRow[] = [
      [
        { text: 'Property', options: { bold: true, color: WHITE, fill: { color: NAVY } } },
        { text: 'Solid', options: { bold: true, color: CYAN_LIGHT, fill: { color: NAVY } } },
        { text: 'Liquid', options: { bold: true, color: 'A5F3FC', fill: { color: NAVY } } },
        { text: 'Gas', options: { bold: true, color: GOLD, fill: { color: NAVY } } },
      ],
      ['Arrangement', 'Tightly packed, ordered', 'Close, disordered', 'Widely separated, random'],
      ['Spacing', 'Very small', 'Small', 'Very large'],
      ['Movement', 'Vibrate about fixed sites', 'Slide & roll past neighbors', 'Rapid random translation'],
      ['Forces', 'Very strong', 'Moderate', 'Weak / negligible'],
      ['Shape', 'Definite', 'Takes container shape', 'Indefinite'],
      ['Volume', 'Definite', 'Definite', 'Fills container'],
      ['Compressibility', 'Negligible', 'Very low', 'Highly compressible'],
      ['Kinetic Energy', 'Lowest (vibrational)', 'Intermediate', 'Highest'],
    ].map((r, rIdx) =>
      rIdx === 0
        ? (r as PptxGenJS.TableCell[])
        : (r as string[]).map((cell, cIdx) => ({
            text: cell,
            options: {
              bold: cIdx === 0,
              color: SLATE_900,
              fill: { color: rIdx % 2 === 1 ? WHITE : OFF_WHITE },
            },
          }))
    );

    s.addTable(rows, {
      x: 0.6,
      y: 1.6,
      w: 8.8,
      colW: [1.9, 2.3, 2.3, 2.3],
      fontFace: 'Plus Jakarta Sans',
      fontSize: 10,
      border: { pt: 0.75, color: BORDER_LIGHT },
      margin: [4, 6, 4, 6],
    });
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 9: Temperature & KE
  {
    const meta = SLIDES[8];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, true);
    s.addText(
      '• Temperature measures the average translational kinetic energy of particles.\n• Heating raises average molecular speed; cooling lowers kinetic energy.\n• Particles keep moving even at low temperatures.',
      {
        x: 0.6,
        y: 1.7,
        w: 4.8,
        h: 1.8,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 12,
        color: WHITE,
        paraSpaceAfter: 8,
      }
    );
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y: 3.55,
      w: 4.8,
      h: 1.4,
      rectRadius: 0.08,
      fill: { color: NAVY_CARD },
      line: { color: GOLD, width: 1 },
    });
    s.addText('KE_avg = (3 / 2) k_B T', {
      x: 0.8,
      y: 3.68,
      w: 4.4,
      h: 0.45,
      fontFace: 'IBM Plex Mono',
      fontSize: 18,
      bold: true,
      color: GOLD,
    });
    s.addText(
      'KE_avg: avg translational energy (J) · k_B = 1.38×10⁻²³ J/K · T: Kelvin temp (K).\n(Enrichment insight beyond required Matric numericals.)',
      {
        x: 0.8,
        y: 4.18,
        w: 4.4,
        h: 0.65,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 9.5,
        color: 'CBD5E1',
      }
    );
    drawParticlesBox(pptx, s, 'gas', 5.65, 1.7, 3.75, 3.25);
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 10: Heating Matter
  {
    const meta = SLIDES[9];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, false);
    const phases = [
      { title: '1. Solid Heated', desc: 'Particles vibrate faster; temperature rises until melting point.' },
      { title: '2. Melting (S → L)', desc: 'Added energy breaks rigid lattice positions at constant temperature.' },
      { title: '3. Liquid Heated', desc: 'Particles slide faster until bulk evaporation begins.' },
      { title: '4. Boiling (L → G)', desc: 'Cohesive forces are overcome; gas bubbles form throughout the liquid.' },
    ];
    phases.forEach((p, idx) => {
      const px = 0.6 + idx * 2.25;
      s.addShape(pptx.ShapeType.roundRect, {
        x: px,
        y: 1.75,
        w: 2.05,
        h: 2.95,
        rectRadius: 0.08,
        fill: { color: OFF_WHITE },
        line: { color: idx % 2 === 1 ? GOLD : ROYAL, width: 1.1 },
      });
      s.addText(p.title, {
        x: px + 0.12,
        y: 1.9,
        w: 1.81,
        h: 0.45,
        fontFace: 'Outfit',
        fontSize: 12,
        bold: true,
        color: NAVY,
      });
      s.addText(p.desc, {
        x: px + 0.12,
        y: 2.45,
        w: 1.81,
        h: 1.8,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 10.5,
        color: SLATE_600,
      });
    });
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 11: Diffusion
  {
    const meta = SLIDES[10];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, false);
    s.addText(
      '• Definition: Net movement of particles from higher concentration to lower concentration via random motion.\n• Perfume in a Room: Vapor molecules collide randomly with air molecules and spread throughout the room.\n• Gases vs. Liquids: Gases diffuse much faster because molecules move faster and travel farther between collisions.',
      {
        x: 0.6,
        y: 1.75,
        w: 4.85,
        h: 3.0,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 12,
        color: SLATE_900,
        paraSpaceAfter: 10,
      }
    );
    if (perfumeImg) {
      s.addImage({ data: perfumeImg, x: 5.7, y: 1.75, w: 3.7, h: 3.05 });
    } else {
      drawParticlesBox(pptx, s, 'gas', 5.7, 1.75, 3.7, 3.05);
    }
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 12: Brownian Motion
  {
    const meta = SLIDES[11];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, true);
    s.addText(
      '• Discovered by Robert Brown (1827) observing pollen grains in water.\n• Tiny suspended particles (pollen or smoke) trace an erratic zigzag path.\n• Cause: Unbalanced bombardment by unseen, rapidly moving fluid molecules.\n• Direct experimental proof of ceaseless molecular motion.',
      {
        x: 0.6,
        y: 1.75,
        w: 4.85,
        h: 3.0,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 12,
        color: WHITE,
        paraSpaceAfter: 10,
      }
    );
    s.addShape(pptx.ShapeType.roundRect, {
      x: 5.7,
      y: 1.75,
      w: 3.7,
      h: 3.05,
      rectRadius: 0.08,
      fill: { color: '071426' },
      line: { color: '334155', width: 1.2 },
    });
    // Zigzag path representation
    const pts = [
      [6.4, 3.4], [6.9, 2.7], [7.3, 3.2], [7.9, 2.4], [8.3, 3.5], [8.8, 2.9],
    ];
    for (let i = 0; i < pts.length - 1; i++) {
      s.addShape(pptx.ShapeType.line, {
        x: Math.min(pts[i][0], pts[i + 1][0]),
        y: Math.min(pts[i][1], pts[i + 1][1]),
        w: Math.abs(pts[i + 1][0] - pts[i][0]),
        h: Math.abs(pts[i + 1][1] - pts[i][1]),
        line: { color: GOLD, width: 2 },
      });
    }
    s.addShape(pptx.ShapeType.ellipse, {
      x: 8.68,
      y: 2.78,
      w: 0.28,
      h: 0.28,
      fill: { color: GOLD },
      line: { color: WHITE, width: 1 },
    });
    s.addText('Zigzag path of suspended particle', {
      x: 5.85,
      y: 4.4,
      w: 3.4,
      h: 0.25,
      fontFace: 'IBM Plex Mono',
      fontSize: 8.5,
      align: 'center',
      color: 'CBD5E1',
    });
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 13: Intermolecular Forces
  {
    const meta = SLIDES[12];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, false);
    const cols = [
      { t: 'Solids · Strong Forces', b: 'Hold particles tightly in lattices, giving high melting points and rigidity.' },
      { t: 'Liquids · Moderate Forces', b: 'Maintain cohesion and surface tension while permitting fluid flow.' },
      { t: 'Gases · Weak Forces', b: 'Allow particles to remain far apart and expand across any volume.' },
    ];
    cols.forEach((c, i) => {
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.6 + i * 3.0,
        y: 1.75,
        w: 2.8,
        h: 3.0,
        rectRadius: 0.08,
        fill: { color: OFF_WHITE },
        line: { color: BORDER_LIGHT, width: 1 },
      });
      s.addText(c.t, {
        x: 0.75 + i * 3.0,
        y: 1.95,
        w: 2.5,
        h: 0.45,
        fontFace: 'Outfit',
        fontSize: 13,
        bold: true,
        color: ROYAL,
      });
      s.addText(c.b, {
        x: 0.75 + i * 3.0,
        y: 2.55,
        w: 2.5,
        h: 1.8,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 11.5,
        color: SLATE_900,
      });
    });
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 14: Gas Pressure
  {
    const meta = SLIDES[13];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, true);
    s.addText(
      '• Gas molecules move randomly and collide elastically with container walls.\n• Each impact exerts a tiny outward normal force.\n• Billions of impacts per second over area A produce steady pressure.',
      {
        x: 0.6,
        y: 1.7,
        w: 4.85,
        h: 1.75,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 12,
        color: WHITE,
        paraSpaceAfter: 8,
      }
    );
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y: 3.55,
      w: 4.85,
      h: 1.3,
      rectRadius: 0.08,
      fill: { color: NAVY_CARD },
      line: { color: CYAN, width: 1 },
    });
    s.addText('P = F / A', {
      x: 0.8,
      y: 3.68,
      w: 4.4,
      h: 0.45,
      fontFace: 'IBM Plex Mono',
      fontSize: 22,
      bold: true,
      color: GOLD,
    });
    s.addText('P: Pressure (Pa = N/m²)  ·  F: Force (N)  ·  A: Wall Area (m²)\n1 atm ≈ 101.3 kPa', {
      x: 0.8,
      y: 4.2,
      w: 4.4,
      h: 0.55,
      fontFace: 'IBM Plex Mono',
      fontSize: 10,
      color: 'CBD5E1',
    });
    drawParticlesBox(pptx, s, 'gas', 5.7, 1.7, 3.7, 3.15);
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 15: Effect of Temperature on Gas Pressure
  {
    const meta = SLIDES[14];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, false);
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y: 1.75,
      w: 8.8,
      h: 0.85,
      rectRadius: 0.08,
      fill: { color: 'EFF6FF' },
      line: { color: ROYAL, width: 1 },
    });
    s.addText(
      'Increasing Temperature  →  Higher Average KE  →  Faster Molecules  →  Harder & More Frequent Collisions  →  Greater Gas Pressure',
      {
        x: 0.8,
        y: 1.9,
        w: 8.4,
        h: 0.55,
        fontFace: 'Outfit',
        fontSize: 13,
        bold: true,
        align: 'center',
        color: NAVY,
      }
    );
    s.addText(
      'Conditions: Constant Volume (rigid container) and fixed amount of gas.\n\nBecause the container cannot expand, higher kinetic energy causes molecules to strike the inner walls both harder and more often.',
      {
        x: 0.6,
        y: 2.85,
        w: 5.0,
        h: 2.0,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 12,
        color: SLATE_900,
      }
    );
    drawParticlesBox(pptx, s, 'gas', 5.8, 2.75, 3.6, 2.15);
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 16: Boyle's Law
  {
    const meta = SLIDES[15];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, false);
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y: 1.65,
      w: 4.8,
      h: 1.05,
      rectRadius: 0.08,
      fill: { color: NAVY },
    });
    s.addText('P₁V₁ = P₂V₂   (P ∝ 1/V)', {
      x: 0.8,
      y: 1.78,
      w: 4.4,
      h: 0.4,
      fontFace: 'IBM Plex Mono',
      fontSize: 18,
      bold: true,
      color: GOLD,
    });
    s.addText('Conditions: Fixed mass of gas at constant Temperature (T)', {
      x: 0.8,
      y: 2.24,
      w: 4.4,
      h: 0.3,
      fontFace: 'Plus Jakarta Sans',
      fontSize: 10,
      color: 'BAE6FD',
    });
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y: 2.85,
      w: 4.8,
      h: 2.05,
      rectRadius: 0.08,
      fill: { color: OFF_WHITE },
      line: { color: BORDER_LIGHT, width: 1 },
    });
    s.addText(
      'Solved Syringe Numerical:\nTrapped air occupies V₁ = 60 cm³ at P₁ = 100 kPa. Compressed to V₂ = 20 cm³ at constant T:\n\nP₂ = (P₁ × V₁) / V₂ = (100 × 60) / 20 = 300 kPa',
      {
        x: 0.78,
        y: 2.98,
        w: 4.45,
        h: 1.8,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 11,
        color: SLATE_900,
      }
    );
    // Simple editable chart schematic
    s.addShape(pptx.ShapeType.roundRect, {
      x: 5.65,
      y: 1.65,
      w: 3.75,
      h: 3.25,
      rectRadius: 0.08,
      fill: { color: OFF_WHITE },
      line: { color: BORDER_LIGHT, width: 1 },
    });
    s.addText('P vs. V Inverse Curve\n\n• Halving Volume doubles Pressure\n• Syringe demo: pushing plunger traps molecules in smaller volume, doubling wall collision frequency.', {
      x: 5.85,
      y: 2.0,
      w: 3.35,
      h: 2.5,
      fontFace: 'Plus Jakarta Sans',
      fontSize: 11.5,
      color: SLATE_900,
    });
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 17: Charles's Law
  {
    const meta = SLIDES[16];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, true);
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y: 1.65,
      w: 4.8,
      h: 1.05,
      rectRadius: 0.08,
      fill: { color: NAVY_CARD },
      line: { color: CYAN, width: 1 },
    });
    s.addText('V₁ / T₁ = V₂ / T₂   (V ∝ T)', {
      x: 0.8,
      y: 1.78,
      w: 4.4,
      h: 0.4,
      fontFace: 'IBM Plex Mono',
      fontSize: 18,
      bold: true,
      color: GOLD,
    });
    s.addText('Mandatory Kelvin: T(K) = T(°C) + 273.15 · Conditions: Constant P & n', {
      x: 0.8,
      y: 2.24,
      w: 4.4,
      h: 0.3,
      fontFace: 'Plus Jakarta Sans',
      fontSize: 9.5,
      color: 'E2E8F0',
    });
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y: 2.85,
      w: 4.8,
      h: 2.05,
      rectRadius: 0.08,
      fill: { color: NAVY_CARD },
      line: { color: '334155', width: 1 },
    });
    s.addText(
      'Solved Balloon Numerical:\nV₁ = 300 cm³ at 27 °C (300.15 K), heated to 127 °C (400.15 K) at constant P:\n\nV₂ = (300 × 400.15) / 300.15 ≈ 400 cm³',
      {
        x: 0.78,
        y: 2.98,
        w: 4.45,
        h: 1.8,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 11,
        color: WHITE,
      }
    );
    if (balloonImg) {
      s.addImage({ data: balloonImg, x: 5.65, y: 1.65, w: 3.75, h: 3.25 });
    }
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 18: Applications
  {
    const meta = SLIDES[17];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, false);
    const apps = [
      { t: '1. Vehicle Tyres', d: 'Driving warms air inside tyres, raising molecular speed and pressure.', img: tyreImg },
      { t: '2. Hot-Air Balloons', d: 'Heated air expands (Charles\'s Law), lowering density for lift.', img: balloonImg },
      { t: '3. Perfume Diffusion', d: 'Random gas collisions disperse scent across rooms.', img: perfumeImg },
      { t: '4. Medical Syringes', d: 'Pulling plunger lowers pressure below atmospheric (Boyle\'s Law).', img: null },
      { t: '5. Refrigeration & HVAC', d: 'Phase-change cycles absorb and reject latent heat continuously.', img: null },
      { t: '6. CNG & Gas Cylinders', d: 'High pressure compresses widely spaced molecules safely.', img: null },
    ];
    apps.forEach((a, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const ax = 0.6 + col * 3.0;
      const ay = 1.65 + row * 1.72;
      s.addShape(pptx.ShapeType.roundRect, {
        x: ax,
        y: ay,
        w: 2.8,
        h: 1.55,
        rectRadius: 0.06,
        fill: { color: OFF_WHITE },
        line: { color: BORDER_LIGHT, width: 0.8 },
      });
      if (a.img) {
        s.addImage({ data: a.img, x: ax + 0.1, y: ay + 0.1, w: 0.9, h: 0.72 });
      }
      s.addText(a.t, {
        x: a.img ? ax + 1.08 : ax + 0.12,
        y: ay + 0.12,
        w: a.img ? 1.62 : 2.56,
        h: 0.35,
        fontFace: 'Outfit',
        fontSize: 11,
        bold: true,
        color: ROYAL,
      });
      s.addText(a.d, {
        x: ax + 0.12,
        y: ay + 0.88,
        w: 2.56,
        h: 0.6,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 9.5,
        color: SLATE_600,
      });
    });
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 19: Common Misconceptions
  {
    const meta = SLIDES[18];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, true);
    const items = [
      ['Myth: Solid particles are motionless.', 'Physics: They vibrate continuously about fixed lattice sites.'],
      ['Myth: Cooling stops molecular motion.', 'Physics: Motion slows as T drops, never stopping at ordinary temperatures.'],
      ['Myth: Gas particles swell when heated.', 'Physics: Particle size is fixed; speed and average spacing increase.'],
      ['Myth: All matter has identical molecules.', 'Physics: Different substances have distinct atoms/molecules and forces.'],
      ['Myth: Temperature and heat are identical.', 'Physics: Temperature tracks avg KE (K); heat is energy transferred (J).'],
    ];
    items.forEach(([m, t], i) => {
      const ry = 1.68 + i * 0.66;
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.6,
        y: ry,
        w: 8.8,
        h: 0.56,
        rectRadius: 0.05,
        fill: { color: NAVY_CARD },
        line: { color: '1E3A5F', width: 0.8 },
      });
      s.addText(m, {
        x: 0.75,
        y: ry + 0.12,
        w: 3.6,
        h: 0.35,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 10,
        bold: true,
        color: 'FDA4AF',
      });
      s.addText(t, {
        x: 4.5,
        y: ry + 0.12,
        w: 4.75,
        h: 0.35,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 10,
        color: 'E2E8F0',
      });
    });
    s.addNotes(meta.speakerNotes);
  }

  // SLIDE 20 & 21: Conceptual Challenge + Answers
  {
    const metaQ = SLIDES[19];
    const sQ = pptx.addSlide();
    addSlideChrome(pptx, sQ, metaQ.section, metaQ.displayLabel, metaQ.title, metaQ.subtitle, false);
    CONCEPTUAL_CHALLENGES.forEach((q, i) => {
      sQ.addShape(pptx.ShapeType.roundRect, {
        x: 0.6,
        y: 1.68 + i * 0.66,
        w: 8.8,
        h: 0.56,
        rectRadius: 0.05,
        fill: { color: OFF_WHITE },
        line: { color: BORDER_LIGHT, width: 0.8 },
      });
      sQ.addText(`0${q.id}.  ${q.question}`, {
        x: 0.78,
        y: 1.78 + i * 0.66,
        w: 8.4,
        h: 0.38,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 11.5,
        bold: true,
        color: SLATE_900,
      });
    });
    sQ.addNotes(metaQ.speakerNotes);

    const metaA = SLIDES[20];
    const sA = pptx.addSlide();
    addSlideChrome(pptx, sA, metaA.section, metaA.displayLabel, metaA.title, metaA.subtitle, false);
    CONCEPTUAL_CHALLENGES.forEach((q, i) => {
      sA.addShape(pptx.ShapeType.roundRect, {
        x: 0.6,
        y: 1.65 + i * 0.68,
        w: 8.8,
        h: 0.6,
        rectRadius: 0.05,
        fill: { color: OFF_WHITE },
        line: { color: BORDER_LIGHT, width: 0.8 },
      });
      sA.addText(`0${q.id} [${q.keyMechanism}]: ${q.answer}`, {
        x: 0.75,
        y: 1.72 + i * 0.68,
        w: 8.5,
        h: 0.46,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 9.5,
        color: SLATE_900,
      });
    });
    sA.addNotes(metaA.speakerNotes);
  }

  // SLIDE 22 & 23: Practice + Key
  {
    const metaP = SLIDES[21];
    const sP = pptx.addSlide();
    addSlideChrome(pptx, sP, metaP.section, metaP.displayLabel, metaP.title, metaP.subtitle, true);
    sP.addText(
      `MCQs:\n1. ${PRACTICE_MCQS[0].question}\n   A) Motionless  B) Vibrate about fixed sites  C) Slide freely  D) Grow larger\n\n2. ${PRACTICE_MCQS[1].question}\n   A) 1/4 P  B) Unchanged  C) 4× P  D) 2× P`,
      {
        x: 0.6,
        y: 1.7,
        w: 4.3,
        h: 3.1,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 10.5,
        color: WHITE,
      }
    );
    sP.addText(
      `Conceptual:\n• Why does water take container shape yet keep fixed volume?\n• Distinguish temperature from heat.\n\nNumericals:\n• ${WORKED_PROBLEMS[0].prompt}\n\n• ${WORKED_PROBLEMS[1].prompt}`,
      {
        x: 5.1,
        y: 1.7,
        w: 4.3,
        h: 3.1,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 10,
        color: 'E2E8F0',
      }
    );
    sP.addNotes(metaP.speakerNotes);

    const metaK = SLIDES[22];
    const sK = pptx.addSlide();
    addSlideChrome(pptx, sK, metaK.section, metaK.displayLabel, metaK.title, metaK.subtitle, false);
    sK.addText(
      'MCQ Key:  1 → B (continuous lattice vibration)   |   2 → C (P₁V₁ = P₂V₂ -> 4× pressure)\nConceptual: Liquids are closely packed (fixed volume) yet slide freely (variable shape); Temperature tracks avg KE while Heat is thermal energy transferred.',
      {
        x: 0.6,
        y: 1.65,
        w: 8.8,
        h: 0.85,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 10.5,
        color: SLATE_900,
      }
    );
    WORKED_PROBLEMS.forEach((wp, idx) => {
      sK.addShape(pptx.ShapeType.roundRect, {
        x: 0.6 + idx * 4.5,
        y: 2.65,
        w: 4.3,
        h: 2.25,
        rectRadius: 0.08,
        fill: { color: OFF_WHITE },
        line: { color: ROYAL, width: 1 },
      });
      sK.addText(`${wp.category}  →  ${wp.finalAnswer}`, {
        x: 0.78 + idx * 4.5,
        y: 2.78,
        w: 3.95,
        h: 0.35,
        fontFace: 'Outfit',
        fontSize: 11.5,
        bold: true,
        color: ROYAL,
      });
      sK.addText(`Given: ${wp.given.join(', ')}\nFormula: ${wp.formula}\n${wp.steps.join('\n')}`, {
        x: 0.78 + idx * 4.5,
        y: 3.2,
        w: 3.95,
        h: 1.55,
        fontFace: 'IBM Plex Mono',
        fontSize: 8.5,
        color: SLATE_900,
      });
    });
    sK.addNotes(metaK.speakerNotes);
  }

  // SLIDE 24: Summary & References
  {
    const meta = SLIDES[23];
    const s = pptx.addSlide();
    addSlideChrome(pptx, s, meta.section, meta.displayLabel, meta.title, meta.subtitle, true);
    const chain = ['Matter', 'Particles', 'Random Motion', 'Kinetic Energy', 'Temperature', 'Diffusion', 'Gas Pressure', 'Gas Laws'];
    chain.forEach((step, idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      const sx = 0.7 + col * 2.25;
      const sy = 1.75 + row * 0.95;
      s.addShape(pptx.ShapeType.roundRect, {
        x: sx,
        y: sy,
        w: 1.95,
        h: 0.65,
        rectRadius: 0.08,
        fill: { color: NAVY_CARD },
        line: { color: idx >= 3 ? GOLD : CYAN_LIGHT, width: 1.2 },
      });
      s.addText(step, {
        x: sx,
        y: sy + 0.15,
        w: 1.95,
        h: 0.35,
        fontFace: 'Outfit',
        fontSize: 12,
        bold: true,
        align: 'center',
        color: WHITE,
      });
    });

    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.7,
      y: 3.75,
      w: 8.6,
      h: 0.85,
      rectRadius: 0.08,
      fill: { color: NAVY_CARD },
      line: { color: GOLD, width: 1 },
    });
    s.addText(
      '"To understand matter, do not just look at what it is made of. Understand how its particles move, interact and transfer energy."',
      {
        x: 0.9,
        y: 3.88,
        w: 8.2,
        h: 0.6,
        fontFace: 'Outfit',
        fontSize: 12.5,
        italic: true,
        align: 'center',
        color: 'FDE68A',
      }
    );
    s.addText(
      'References: Punjab & Federal Board Physics Grade 9  ·  PhET States of Matter & Gas Properties  ·  OpenStax College Physics Ch. 13',
      {
        x: 0.7,
        y: 4.75,
        w: 8.6,
        h: 0.3,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 9.5,
        align: 'center',
        color: 'CBD5E1',
      }
    );
    s.addNotes(meta.speakerNotes);
  }

  await pptx.writeFile({ fileName: 'Kinetic_Molecular_Theory_Grade9_Matric.pptx' });
}
