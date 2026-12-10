import React, { useEffect, useRef } from 'react';

export type SimMode =
  | 'solid'
  | 'liquid'
  | 'gas'
  | 'heating'
  | 'diffusion'
  | 'brownian'
  | 'pressure'
  | 'boyle'
  | 'charles';

interface ParticleCanvasProps {
  mode: SimMode;
  temperatureK?: number; // 50 to 600
  volumePct?: number; // 25 to 100 (for Boyle's law syringe)
  running?: boolean;
  darkBg?: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
  r: number;
  species: 'main' | 'perfume' | 'pollen';
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({
  mode,
  temperatureK = 300,
  volumePct = 70,
  running = true,
  darkBg = true,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propsRef = useRef({ mode, temperatureK, volumePct, running, darkBg });
  propsRef.current = { mode, temperatureK, volumePct, running, darkBg };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 520;
    const H = 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let particles: Particle[] = [];
    let trail: { x: number; y: number }[] = [];
    let wallFlashes: { x: number; y: number; alpha: number }[] = [];
    let animId = 0;

    const initParticles = () => {
      particles = [];
      trail = [];
      wallFlashes = [];
      const m = propsRef.current.mode;

      if (m === 'solid') {
        const cols = 8;
        const rows = 5;
        const spacing = 30;
        const startX = (W - (cols - 1) * spacing) / 2;
        const startY = (H - (rows - 1) * spacing) / 2;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const bx = startX + c * spacing;
            const by = startY + r * spacing;
            particles.push({
              x: bx,
              y: by,
              vx: (Math.random() - 0.5) * 2,
              vy: (Math.random() - 0.5) * 2,
              baseX: bx,
              baseY: by,
              r: 10,
              species: 'main',
            });
          }
        }
      } else if (m === 'liquid') {
        const count = 42;
        for (let i = 0; i < count; i++) {
          const x = 110 + (i % 7) * 44 + (Math.random() - 0.5) * 14;
          const y = 145 + Math.floor(i / 7) * 25 + (Math.random() - 0.5) * 8;
          particles.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 1.4,
            vy: (Math.random() - 0.5) * 1.1,
            baseX: x,
            baseY: y,
            r: 10,
            species: 'main',
          });
        }
      } else if (m === 'heating') {
        const cols = 7;
        const rows = 5;
        const spacing = 36;
        const startX = (W - (cols - 1) * spacing) / 2;
        const startY = (H - (rows - 1) * spacing) / 2 + 25;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const bx = startX + c * spacing;
            const by = startY + r * spacing;
            particles.push({
              x: bx,
              y: by,
              vx: (Math.random() - 0.5) * 2.2,
              vy: (Math.random() - 0.5) * 2.2,
              baseX: bx,
              baseY: by,
              r: 9,
              species: 'main',
            });
          }
        }
      } else if (m === 'diffusion') {
        // Air particles everywhere + concentrated perfume molecules on the left
        for (let i = 0; i < 26; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.6 + Math.random() * 1.1;
          particles.push({
            x: 30 + Math.random() * (W - 60),
            y: 30 + Math.random() * (H - 60),
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            baseX: 0,
            baseY: 0,
            r: 5.5,
            species: 'main',
          });
        }
        for (let i = 0; i < 24; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.8 + Math.random() * 1.2;
          particles.push({
            x: 30 + Math.random() * 75,
            y: 45 + Math.random() * (H - 90),
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            baseX: 0,
            baseY: 0,
            r: 6.5,
            species: 'perfume',
          });
        }
      } else if (m === 'brownian') {
        // One large pollen/smoke particle + 36 fast tiny fluid molecules
        const px = W / 2;
        const py = H / 2;
        particles.push({
          x: px,
          y: py,
          vx: 0,
          vy: 0,
          baseX: px,
          baseY: py,
          r: 17,
          species: 'pollen',
        });
        trail.push({ x: px, y: py });
        for (let i = 0; i < 40; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 2.4 + Math.random() * 1.4;
          particles.push({
            x: 24 + Math.random() * (W - 48),
            y: 24 + Math.random() * (H - 48),
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            baseX: 0,
            baseY: 0,
            r: 4,
            species: 'main',
          });
        }
      } else {
        // gas, pressure, boyle, charles
        const count = m === 'boyle' ? 28 : m === 'charles' ? 24 : 24;
        for (let i = 0; i < count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 2.1 + Math.random() * 1.4;
          particles.push({
            x: 60 + Math.random() * 240,
            y: 50 + Math.random() * (H - 100),
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            baseX: 0,
            baseY: 0,
            r: 6.5,
            species: 'main',
          });
        }
      }
    };

    initParticles();

    const step = () => {
      const { mode: m, temperatureK: temp, volumePct: vol, running: isRunning, darkBg: isDark } =
        propsRef.current;

      const speedFactor = Math.sqrt(Math.max(50, temp) / 300);

      // Clear background
      ctx.fillStyle = isDark ? '#071426' : '#0B1F3A';
      ctx.fillRect(0, 0, W, H);

      // Subtle scientific coordinate grid
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = 40; gx < W; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (let gy = 40; gy < H; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      // Determine active chamber bounds
      let left = 24;
      let right = W - 24;
      let top = 24;
      let bottom = H - 24;

      if (m === 'solid') {
        left = 115;
        right = W - 115;
        top = 55;
        bottom = H - 55;
      } else if (m === 'liquid') {
        left = 95;
        right = W - 95;
        top = 120;
        bottom = H - 24;
        // Draw beaker walls
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(left, 55);
        ctx.lineTo(left, bottom);
        ctx.lineTo(right, bottom);
        ctx.lineTo(right, 55);
        ctx.stroke();
        // Liquid meniscus fill
        ctx.fillStyle = 'rgba(6, 182, 212, 0.09)';
        ctx.fillRect(left + 2, top - 10, right - left - 4, bottom - top + 8);
      } else if (m === 'boyle') {
        left = 36;
        top = 58;
        bottom = H - 58;
        const maxRight = W - 56;
        const minRight = left + 95;
        right = minRight + ((vol - 25) / 75) * (maxRight - minRight);

        // Syringe cylinder body
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.6)';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(left, top, maxRight - left, bottom - top);
        // Piston plunger
        ctx.fillStyle = '#1E3A5F';
        ctx.fillRect(right, top + 2, 16, bottom - top - 4);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(right, top + 2, 16, bottom - top - 4);
        // Plunger rod
        ctx.fillStyle = '#64748B';
        ctx.fillRect(right + 16, H / 2 - 5, maxRight - right + 18, 10);
      } else if (m === 'charles') {
        // Flexible balloon circle whose radius scales with sqrt(T)
        const centerX = W / 2;
        const centerY = H / 2;
        const radius = Math.min(138, Math.max(58, 92 * Math.sqrt(temp / 300)));

        ctx.save();
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(29, 78, 216, 0.14)';
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#38BDF8';
        ctx.stroke();
        ctx.restore();

        // Update particles inside circular balloon
        if (isRunning) {
          for (const p of particles) {
            p.x += p.vx * speedFactor;
            p.y += p.vy * speedFactor;
            const dx = p.x - centerX;
            const dy = p.y - centerY;
            const dist = Math.hypot(dx, dy);
            const maxD = radius - p.r - 2;
            if (dist > maxD && dist > 0) {
              const nx = dx / dist;
              const ny = dy / dist;
              p.x = centerX + nx * maxD;
              p.y = centerY + ny * maxD;
              const dot = p.vx * nx + p.vy * ny;
              p.vx -= 2 * dot * nx;
              p.vy -= 2 * dot * ny;
            }
          }
        }
      } else {
        // Standard chamber border
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(left, top, right - left, bottom - top);
      }

      if (m !== 'charles' && isRunning) {
        if (m === 'solid') {
          const amp = 2.4 * speedFactor;
          for (const p of particles) {
            p.x = p.baseX + (Math.random() - 0.5) * amp * 2;
            p.y = p.baseY + (Math.random() - 0.5) * amp * 2;
          }
        } else if (m === 'liquid') {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx * speedFactor;
            p.y += p.vy * speedFactor + 0.04;
            if (p.x < left + p.r + 3) {
              p.x = left + p.r + 3;
              p.vx = Math.abs(p.vx);
            }
            if (p.x > right - p.r - 3) {
              p.x = right - p.r - 3;
              p.vx = -Math.abs(p.vx);
            }
            if (p.y < top + p.r) {
              p.y = top + p.r;
              p.vy = Math.abs(p.vy) * 0.7;
            }
            if (p.y > bottom - p.r - 3) {
              p.y = bottom - p.r - 3;
              p.vy = -Math.abs(p.vy) * 0.85;
            }
            // Soft separation so liquid particles slide without overlapping
            for (let j = i + 1; j < particles.length; j++) {
              const q = particles[j];
              const dx = q.x - p.x;
              const dy = q.y - p.y;
              const dist = Math.hypot(dx, dy);
              const minDist = p.r + q.r + 3;
              if (dist > 0 && dist < minDist) {
                const overlap = (minDist - dist) * 0.35;
                const nx = dx / dist;
                const ny = dy / dist;
                p.x -= nx * overlap;
                p.y -= ny * overlap;
                q.x += nx * overlap;
                q.y += ny * overlap;
              }
            }
          }
        } else if (m === 'heating') {
          // Transitions continuously from lattice vibration (<=270K) to liquid sliding (270-375K) to gas (>375K)
          if (temp <= 270) {
            const amp = 1.6 + ((temp - 50) / 220) * 3.2;
            for (const p of particles) {
              p.x += (p.baseX - p.x) * 0.15 + (Math.random() - 0.5) * amp;
              p.y += (p.baseY - p.y) * 0.15 + (Math.random() - 0.5) * amp;
            }
          } else if (temp <= 375) {
            const liqTop = 120;
            for (const p of particles) {
              p.x += p.vx * speedFactor * 0.8;
              p.y += p.vy * speedFactor * 0.8 + 0.05;
              if (p.x < left + p.r) { p.x = left + p.r; p.vx = Math.abs(p.vx); }
              if (p.x > right - p.r) { p.x = right - p.r; p.vx = -Math.abs(p.vx); }
              if (p.y < liqTop + p.r) { p.y = liqTop + p.r; p.vy = Math.abs(p.vy); }
              if (p.y > bottom - p.r) { p.y = bottom - p.r; p.vy = -Math.abs(p.vy); }
            }
          } else {
            for (const p of particles) {
              p.x += p.vx * speedFactor * 1.45;
              p.y += p.vy * speedFactor * 1.45;
              if (p.x < left + p.r) { p.x = left + p.r; p.vx = Math.abs(p.vx); }
              if (p.x > right - p.r) { p.x = right - p.r; p.vx = -Math.abs(p.vx); }
              if (p.y < top + p.r) { p.y = top + p.r; p.vy = Math.abs(p.vy); }
              if (p.y > bottom - p.r) { p.y = bottom - p.r; p.vy = -Math.abs(p.vy); }
            }
          }
        } else {
          // Gas, diffusion, brownian, pressure, boyle
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx * speedFactor;
            p.y += p.vy * speedFactor;

            if (p.x < left + p.r) {
              p.x = left + p.r;
              p.vx = Math.abs(p.vx);
              if (m === 'pressure' || m === 'boyle') wallFlashes.push({ x: left, y: p.y, alpha: 0.9 });
            }
            if (p.x > right - p.r) {
              p.x = right - p.r;
              p.vx = -Math.abs(p.vx);
              if (m === 'pressure' || m === 'boyle') wallFlashes.push({ x: right, y: p.y, alpha: 0.9 });
            }
            if (p.y < top + p.r) {
              p.y = top + p.r;
              p.vy = Math.abs(p.vy);
              if (m === 'pressure' || m === 'boyle') wallFlashes.push({ x: p.x, y: top, alpha: 0.9 });
            }
            if (p.y > bottom - p.r) {
              p.y = bottom - p.r;
              p.vy = -Math.abs(p.vy);
              if (m === 'pressure' || m === 'boyle') wallFlashes.push({ x: p.x, y: bottom, alpha: 0.9 });
            }
          }

          // Collisions for Brownian motion or diffusion
          if (m === 'brownian') {
            const pollen = particles[0];
            for (let i = 1; i < particles.length; i++) {
              const g = particles[i];
              const dx = pollen.x - g.x;
              const dy = pollen.y - g.y;
              const dist = Math.hypot(dx, dy);
              const minDist = pollen.r + g.r;
              if (dist > 0 && dist < minDist) {
                const nx = dx / dist;
                const ny = dy / dist;
                g.x = pollen.x - nx * minDist;
                g.y = pollen.y - ny * minDist;
                g.vx = -g.vx;
                g.vy = -g.vy;
                // Transfer gentle impulse to pollen
                pollen.vx += nx * 0.65 * speedFactor;
                pollen.vy += ny * 0.65 * speedFactor;
              }
            }
            // Viscous damping on pollen
            pollen.vx *= 0.96;
            pollen.vy *= 0.96;
            trail.push({ x: pollen.x, y: pollen.y });
            if (trail.length > 260) trail.shift();
          }
        }
      }

      // Draw solid bonds if solid or low-T heating
      if (m === 'solid' || (m === 'heating' && temp <= 270)) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const d = Math.hypot(particles[i].baseX - particles[j].baseX, particles[i].baseY - particles[j].baseY);
            if (d < 42) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw Brownian zigzag trail
      if (m === 'brownian' && trail.length > 1) {
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 1.75;
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length; i++) {
          ctx.lineTo(trail[i].x, trail[i].y);
        }
        ctx.stroke();
      }

      // Draw wall collision flashes
      for (let i = wallFlashes.length - 1; i >= 0; i--) {
        const f = wallFlashes[i];
        ctx.fillStyle = `rgba(245, 158, 11, ${f.alpha})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        f.alpha -= 0.06;
        if (f.alpha <= 0) wallFlashes.splice(i, 1);
      }

      // Draw velocity arrows for gas mode
      if (m === 'gas' || m === 'pressure') {
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.75)';
        ctx.lineWidth = 1.4;
        for (const p of particles) {
          const ax = p.x + p.vx * speedFactor * 6;
          const ay = p.y + p.vy * speedFactor * 6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(ax, ay);
          ctx.stroke();
        }
      }

      // Draw particles
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.species === 'pollen') {
          ctx.fillStyle = '#F59E0B';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#FEF3C7';
          ctx.stroke();
        } else if (p.species === 'perfume') {
          ctx.fillStyle = '#F59E0B';
          ctx.fill();
        } else {
          ctx.fillStyle = m === 'solid' ? '#38BDF8' : m === 'liquid' ? '#06B6D4' : '#38BDF8';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block rounded-lg ${className}`}
      aria-label={`Interactive particle simulation showing ${mode} molecular motion`}
    />
  );
};
