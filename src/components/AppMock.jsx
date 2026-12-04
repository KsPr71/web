import { useEffect, useState } from 'react';
import Icon from './Icons.jsx';

// Maqueta animada de la ventana de WinCopier: velocímetro con aguja, anillo de
// progreso total, anillo interior del archivo actual y estadísticas.
const SEGMENTS = 34;
const SWEEP = 140;
const START = 200;
const CX = 130;
const CY = 135;

function polar(r, deg) {
  const a = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
}

function arc(r, startDeg, sweepDeg) {
  if (sweepDeg <= 0.01) return '';
  if (sweepDeg >= 359.99) sweepDeg = 359.99;
  const [x1, y1] = polar(r, startDeg);
  const [x2, y2] = polar(r, startDeg + sweepDeg);
  return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${sweepDeg > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

function segmentColor(t) {
  const stops = [[0, [18, 184, 134]], [0.6, [245, 159, 0]], [1, [240, 62, 62]]];
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) {
      const [p0, c0] = stops[i - 1];
      const [p1, c1] = stops[i];
      const k = (t - p0) / (p1 - p0);
      return `rgb(${c0.map((v, j) => Math.round(v + (c1[j] - v) * k)).join(',')})`;
    }
  }
  return 'rgb(240,62,62)';
}

const FILES = ['CAP-07', 'CAP-08', 'CAP-09', 'CAP-10', 'CAP-11'];

export default function AppMock() {
  const [state, setState] = useState({ total: 34, file: 10, speed: 118, index: 2 });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    let tick = 0;
    const id = setInterval(() => {
      tick++;
      setState((s) => {
        let file = s.file + 4.5;
        let index = s.index;
        if (file >= 100) {
          file = 0;
          index = (index + 1) % FILES.length;
        }
        const total = s.total >= 99.5 ? 4 : s.total + 0.45;
        const speed = tick % 4 === 0 ? Math.max(40, Math.min(185, s.speed + (Math.random() - 0.5) * 60)) : s.speed;
        return { total, file, speed, index };
      });
    }, 160);
    return () => clearInterval(id);
  }, []);

  const fraction = state.speed / 200;
  const active = Math.floor(fraction * SEGMENTS);
  const step = SWEEP / SEGMENTS;
  const remainingSeconds = Math.round(((100 - state.total) * 54) / state.speed);

  return (
    <div className="mock" aria-label="Vista previa de la ventana de progreso de WinCopier" role="img">
      <div className="mock-titlebar">
        <img src="/logo-animado.svg" alt="" width="40" height="23" />
        <strong>WinCopier</strong>
        <span className="chip chip-brand">COPIANDO</span>
        <span className="mock-caption" aria-hidden="true">— ▢ ✕</span>
      </div>

      <div className="mock-route">
        <span className="dot dot-blue" /> E:\Series\STARTUP
        <Icon name="arrow" size={14} />
        <span className="dot dot-pink" /> F:\ (USB)
      </div>

      <svg viewBox="0 0 260 240" className="mock-gauge">
        {Array.from({ length: SEGMENTS }, (_, i) => (
          <path
            key={i}
            d={arc(100, START + i * step + 0.45, step - 0.9)}
            stroke={i < active ? segmentColor((i + 0.5) / SEGMENTS) : 'var(--track)'}
            strokeWidth="14"
            fill="none"
          />
        ))}
        <text x="26" y="124" className="mock-axis">0</text>
        <text x="216" y="124" className="mock-axis">200</text>
        <g className="mock-needle" style={{ transform: `rotate(${-70 + SWEEP * fraction}deg)` }}>
          <line x1="130" y1="48" x2="130" y2="20" stroke="var(--text)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="130" cy="18" r="3.5" fill="var(--text)" />
        </g>
        <circle cx={CX} cy={CY} r="70" fill="var(--mock-inner)" stroke="var(--track)" strokeWidth="3" />
        <path d={arc(70, -90, 3.6 * state.total)} stroke="#12B886" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d={arc(62, -90, 3.6 * state.file)} stroke="#12B886" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" fill="none" />
        <text x="130" y="147" textAnchor="middle" className="mock-percent">{Math.round(state.total)}%</text>
        <text x="130" y="168" textAnchor="middle" className="mock-sub">{Math.round(state.total / 4.2)}/24 · 9,4 GB</text>
        <text x="130" y="228" textAnchor="middle" className="mock-speed">{Math.round(state.speed)} MB/s</text>
      </svg>

      <div className="mock-file">
        <span>STARTUP [TEMP 3] <b>{FILES[state.index]}</b>.mp4</span>
        <span className="mock-file-pct">{Math.round(state.file)} %</span>
      </div>

      <div className="mock-stats">
        <div><small>Transcurrido</small><b>01:12</b></div>
        <div><small>Restante</small><b>{String(Math.floor(remainingSeconds / 60)).padStart(2, '0')}:{String(remainingSeconds % 60).padStart(2, '0')}</b></div>
        <div><small>Copiado</small><b>{(9.4 * state.total / 100).toFixed(1).replace('.', ',')} GB</b></div>
      </div>

      <div className="mock-actions">
        <span className="btn btn-ghost">Pausar</span>
        <span className="btn btn-ghost btn-danger">Cancelar</span>
      </div>
    </div>
  );
}
