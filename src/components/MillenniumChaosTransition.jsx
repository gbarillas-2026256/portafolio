import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const clamp = (v) => Math.min(1, Math.max(0, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const THEME_PALETTES = {
  hybrid: {
    gateBg: '#090E1A',
    portalCore: '#05070D',
    portalMid: '#241418',
    portalOuter: '#6D182A',
    accent: '#E11D48',
    gold: '#D4AF37',
    goldBright: '#FDE68A',
    glyph: 'rgba(253, 230, 138, 0.78)',
    text: '#F8FAFC',
  },
  pro: {
    gateBg: '#0F172A',
    portalCore: '#081020',
    portalMid: '#1C2540',
    portalOuter: '#7A5B14',
    accent: '#BE123C',
    gold: '#C8A236',
    goldBright: '#F6E08E',
    glyph: 'rgba(246, 224, 142, 0.85)',
    text: '#F8FAFC',
  },
  nerv: {
    gateBg: '#07080B',
    portalCore: '#050506',
    portalMid: '#281104',
    portalOuter: '#8F3306',
    accent: '#FF6A13',
    gold: '#E5B83C',
    goldBright: '#FFF0A8',
    glyph: 'rgba(57, 255, 106, 0.72)',
    text: '#F8FAFC',
  },
};

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function hexPath(ctx, r, offsetAngle = 0) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = offsetAngle + (i * Math.PI) / 3;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

/** Pirámide invertida inspirada en geometría sagrada antigua (trazos vectoriales originales). */
function trianglePath(ctx, r, inverted = true) {
  const dir = inverted ? 1 : -1;
  ctx.beginPath();
  for (let i = 0; i < 3; i++) {
    const a = dir * Math.PI / 2 + (i * 2 * Math.PI) / 3;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

/** Emblema de ojo geométrico con tres trazos inferiores, evocando reliquias del Milenio. */
function drawRelicEye(ctx, r, pal, pulse = 1) {
  ctx.save();
  ctx.strokeStyle = pal.goldBright;
  ctx.lineWidth = Math.max(1.5, r * 0.085);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Contorno almendrado
  ctx.beginPath();
  ctx.moveTo(-r, 0);
  ctx.quadraticCurveTo(0, -r * 0.72, r, 0);
  ctx.quadraticCurveTo(0, r * 0.72, -r, 0);
  ctx.closePath();
  ctx.stroke();

  // Iris interior y pupila luminosa
  ctx.fillStyle = pal.gold;
  ctx.globalAlpha = 0.28 + 0.2 * pulse;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 1;
  ctx.strokeStyle = pal.goldBright;
  ctx.lineWidth = Math.max(1.2, r * 0.065);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.33, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = pal.goldBright;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.14 * (0.9 + 0.16 * pulse), 0, Math.PI * 2);
  ctx.fill();

  // Tres rayos inferiores simétricos (geometría antigua original)
  ctx.strokeStyle = pal.gold;
  ctx.lineWidth = Math.max(1.3, r * 0.06);
  const yStart = r * 0.48;
  ctx.beginPath();
  ctx.moveTo(0, yStart);
  ctx.lineTo(0, r * 0.96);
  ctx.moveTo(-r * 0.42, yStart * 0.85);
  ctx.lineTo(-r * 0.62, r * 0.86);
  ctx.moveTo(r * 0.42, yStart * 0.85);
  ctx.lineTo(r * 0.62, r * 0.86);
  ctx.stroke();

  ctx.restore();
}

/** Aro de glifos geométricos originales rotando alrededor del portal. */
function drawGlyphRing(ctx, radius, count, time, pal) {
  ctx.save();
  ctx.rotate(time * 0.0014);
  ctx.strokeStyle = pal.glyph;
  ctx.fillStyle = pal.glyph;
  ctx.lineWidth = 1.4;
  for (let i = 0; i < count; i++) {
    const a = (i * 2 * Math.PI) / count;
    ctx.save();
    ctx.rotate(a);
    ctx.translate(radius, 0);
    const kind = i % 4;
    if (kind === 0) {
      // Pequeño triángulo apuntando hacia afuera
      ctx.beginPath();
      ctx.moveTo(6, 0);
      ctx.lineTo(-4, -4.5);
      ctx.lineTo(-4, 4.5);
      ctx.closePath();
      ctx.stroke();
    } else if (kind === 1) {
      // Rombo dorado
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.lineTo(5, 0);
      ctx.lineTo(0, 5);
      ctx.lineTo(-5, 0);
      ctx.closePath();
      ctx.fill();
    } else if (kind === 2) {
      // Barra doble estilo telemetría NERV
      ctx.beginPath();
      ctx.moveTo(-5, -3);
      ctx.lineTo(5, -3);
      ctx.moveTo(-5, 3);
      ctx.lineTo(5, 3);
      ctx.stroke();
    } else {
      // Punto solar rodeado por arco
      ctx.beginPath();
      ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, 5.2, -Math.PI * 0.4, Math.PI * 0.4);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

/** Cara de la tableta/carta doble: fusión Carta Bakugan + Reliquia del Milenio. */
function drawRelicCardFace(ctx, cw, ch, pal, label, time) {
  const y = -ch / 2;
  ctx.save();

  // Cuerpo principal de la tableta
  roundRect(ctx, 0, y, cw, ch, 15);
  const bg = ctx.createLinearGradient(0, y, cw, y + ch);
  bg.addColorStop(0, pal.gateBg);
  bg.addColorStop(0.5, '#15120D');
  bg.addColorStop(1, pal.gateBg);
  ctx.fillStyle = bg;
  ctx.fill();

  // Borde exterior dorado + línea interior de acento Chaos
  ctx.lineWidth = 3;
  ctx.strokeStyle = pal.gold;
  ctx.stroke();

  roundRect(ctx, 9, y + 9, cw - 18, ch - 18, 9);
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = pal.accent;
  ctx.stroke();

  // Marcas de esquina estilo cartucho / HUD
  const m = 18;
  const k = 12;
  ctx.strokeStyle = pal.goldBright;
  ctx.lineWidth = 2;
  [
    [m, y + m, k, k],
    [cw - m, y + m, -k, k],
    [m, y + ch - m, k, -k],
    [cw - m, y + ch - m, -k, -k],
  ].forEach(([px, py, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(px + dx, py);
    ctx.lineTo(px, py);
    ctx.lineTo(px, py + dy);
    ctx.stroke();
  });

  // Emblema central: Hexágono Chaos + Pirámide invertida + Ojo brillante
  ctx.save();
  ctx.translate(cw / 2, 0);

  ctx.strokeStyle = pal.accent;
  ctx.lineWidth = 2.2;
  hexPath(ctx, cw * 0.34, Math.PI / 6);
  ctx.stroke();

  ctx.strokeStyle = pal.gold;
  ctx.lineWidth = 2.6;
  trianglePath(ctx, cw * 0.31, true);
  ctx.stroke();

  // Líneas de unión sagradas (estilo rompecabezas)
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-cw * 0.25, -cw * 0.14);
  ctx.lineTo(cw * 0.25, -cw * 0.14);
  ctx.moveTo(0, -cw * 0.14);
  ctx.lineTo(0, cw * 0.3);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const pulse = 0.5 + 0.5 * Math.sin(time * 0.015);
  drawRelicEye(ctx, cw * 0.125, pal, pulse);

  ctx.restore();

  // Línea divisoria luminosa de la bisagra central
  ctx.strokeStyle = pal.goldBright;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cw / 2, y + 18);
  ctx.lineTo(cw / 2, y + ch - 18);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Etiquetas superior e inferior
  ctx.textAlign = 'center';
  ctx.fillStyle = pal.goldBright;
  ctx.font = `600 ${Math.round(cw * 0.055)}px "JetBrains Mono", Consolas, monospace`;
  ctx.fillText('GB // CHAOS · RELIC', cw / 2, y + 32);

  ctx.fillStyle = pal.text;
  ctx.font = `700 ${Math.round(cw * 0.058)}px "JetBrains Mono", Consolas, monospace`;
  const bottomText = label ? `// ${label.toUpperCase()}` : '// PORTAL OPEN';
  ctx.fillText(bottomText.slice(0, 22), cw / 2, y + ch - 24);

  ctx.restore();
}

function drawPortal(ctx, cx, cy, r, time, fancy, pal) {
  if (r <= 1) return;

  // Gradiente radial: núcleo oscuro -> aura dorada y carmesí/naranja Chaos
  const g = ctx.createRadialGradient(cx, cy, r * 0.05, cx, cy, r);
  g.addColorStop(0, pal.portalCore);
  g.addColorStop(0.42, pal.portalMid);
  g.addColorStop(0.76, pal.portalOuter);
  g.addColorStop(0.92, pal.gold);
  g.addColorStop(1, pal.goldBright);

  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  if (!fancy) return;

  ctx.save();
  ctx.translate(cx, cy);

  // Rayos solares dorados sutiles (despertar de Artículo del Milenio)
  ctx.save();
  ctx.rotate(-time * 0.0009);
  const rays = 12;
  for (let i = 0; i < rays; i++) {
    ctx.rotate((2 * Math.PI) / rays);
    ctx.fillStyle = i % 2 === 0 ? pal.goldBright : pal.accent;
    ctx.globalAlpha = i % 2 === 0 ? 0.14 : 0.08;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(r * 0.96, -r * 0.055);
    ctx.lineTo(r * 0.96, r * 0.055);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Anillos concéntricos discontinuos estilo Galería Chaos
  ctx.strokeStyle = pal.accent;
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.globalAlpha = 0.78 - i * 0.18;
    ctx.setLineDash([14 + i * 10, 10 + i * 7]);
    ctx.lineDashOffset = -time * 0.14 * (i % 2 ? -1 : 1);
    ctx.beginPath();
    ctx.arc(0, 0, r * (0.28 + i * 0.24), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Aro de glifos geométricos rotando
  ctx.globalAlpha = 0.85;
  drawGlyphRing(ctx, r * 0.62, 16, time, pal);

  // Hexágono Chaos girando horario
  ctx.save();
  ctx.rotate(time * 0.0018);
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = pal.accent;
  ctx.lineWidth = 1.8;
  hexPath(ctx, r * 0.42);
  ctx.stroke();
  ctx.restore();

  // Triángulo dorado girando antihorario
  ctx.save();
  ctx.rotate(-time * 0.0022);
  ctx.globalAlpha = 0.72;
  ctx.strokeStyle = pal.goldBright;
  ctx.lineWidth = 2;
  trianglePath(ctx, r * 0.34, true);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function renderFrame(ctx, w, h, t, time, mobile, pal, tabLabel, statusText) {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h / 2;
  const maxR = Math.hypot(w, h) / 2 + 36;
  const R0 = mobile ? 0 : Math.min(w, h) * 0.22;

  const appear = mobile ? 0 : seg(t, 0, 0.18);
  const open = mobile ? 0 : seg(t, 0.18, 0.44);
  const cover = mobile ? seg(t, 0, 0.42) : seg(t, 0.42, 0.68);
  const reveal = mobile ? seg(t, 0.48, 1) : seg(t, 0.72, 1);

  const portalR = cover > 0 ? R0 + (maxR - R0) * easeInOutCubic(cover) : R0 * easeInOutCubic(open);
  drawPortal(ctx, cx, cy, portalR, time, !mobile, pal);

  // Tableta / Carta doble que se abre como puertas (escritorio)
  if (!mobile && cover === 0) {
    const cw = Math.min(w * 0.62, 260);
    const ch = cw * 1.4;
    const s = easeInOutCubic(appear);
    const sx = 1 - easeInOutCubic(open);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(0.32 + 0.68 * s, 0.32 + 0.68 * s);
    ctx.rotate((1 - s) * -0.28);
    ctx.translate(-cx, -cy);
    ctx.globalAlpha = s;
    ctx.shadowColor = pal.gold;
    ctx.shadowBlur = 28;

    if (sx > 0.01) {
      // Mitad izquierda (bisagra izquierda)
      ctx.save();
      ctx.translate(cx - cw / 2, cy);
      ctx.scale(sx, 1);
      ctx.beginPath();
      ctx.rect(0, -ch / 2, cw / 2, ch);
      ctx.clip();
      drawRelicCardFace(ctx, cw, ch, pal, tabLabel, time);
      ctx.restore();

      // Mitad derecha (bisagra derecha)
      ctx.save();
      ctx.translate(cx + cw / 2, cy);
      ctx.scale(sx, 1);
      ctx.translate(-cw, 0);
      ctx.beginPath();
      ctx.rect(cw / 2, -ch / 2, cw / 2, ch);
      ctx.clip();
      drawRelicCardFace(ctx, cw, ch, pal, tabLabel, time);
      ctx.restore();
    }
    ctx.restore();
  }

  // Emblema + nombre de la pestaña en el clímax de la cobertura
  if (cover > 0.25 && reveal < 0.45) {
    const fadeIn = Math.min(1, (cover - 0.25) * 3.5);
    const fadeOut = 1 - seg(reveal, 0, 0.42);
    ctx.save();
    ctx.globalAlpha = fadeIn * fadeOut;

    if (!mobile) {
      ctx.save();
      ctx.translate(cx, cy - 34);
      drawRelicEye(ctx, 22, pal, 0.5 + 0.5 * Math.sin(time * 0.02));
      ctx.restore();
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = pal.goldBright;
    ctx.font = `600 ${mobile ? 11 : 12}px "JetBrains Mono", Consolas, monospace`;
    ctx.fillText(statusText, cx, cy + (mobile ? -10 : 12));

    ctx.fillStyle = pal.text;
    ctx.font = `700 ${mobile ? 20 : 28}px "Space Grotesk", system-ui, sans-serif`;
    ctx.fillText(tabLabel.toUpperCase(), cx, cy + (mobile ? 18 : 44));
    ctx.restore();
  }

  // Apertura tipo iris circular con doble halo (oro + acento Chaos)
  if (reveal > 0) {
    const hr = maxR * easeInOutCubic(reveal);
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(cx, cy, hr, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 1 - reveal;
    ctx.strokeStyle = pal.goldBright;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, hr, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(0, hr - 8), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

/**
 * Transición Canvas 2D: fusión del portal Bakugan/NERV de Galería Chaos
 * con geometría sagrada dorada inspirada en los Artículos del Milenio.
 */
const MillenniumChaosTransition = forwardRef(function MillenniumChaosTransition(_, ref) {
  const canvasRef = useRef(null);
  const runningRef = useRef(false);
  const rafRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  useImperativeHandle(ref, () => ({
    cancel() {
      cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
      if (canvasRef.current) canvasRef.current.style.visibility = 'hidden';
    },
    play({ theme = 'hybrid', tabLabel = '', statusText = '// PORTAL OPEN', onMid }) {
      const canvas = canvasRef.current;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
      if (canvas) canvas.style.visibility = 'hidden';
      if (!canvas || reduced) {
        onMid?.();
        return;
      }

      const mobile = window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;
      const dpr = mobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        onMid?.();
        return;
      }
      runningRef.current = true;
      canvas.style.visibility = 'visible';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pal = THEME_PALETTES[theme] || THEME_PALETTES.hybrid;
      const duration = mobile ? 460 : 880;
      const midAt = mobile ? 0.45 : 0.7;
      const start = performance.now();
      let swapped = false;

      const tick = (now) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / duration);
        renderFrame(ctx, w, h, progress, elapsed, mobile, pal, tabLabel, statusText);

        if (!swapped && progress >= midAt) {
          swapped = true;
          onMid?.();
        }

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, w, h);
          canvas.style.visibility = 'hidden';
          runningRef.current = false;
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] h-full w-full"
      style={{ visibility: 'hidden' }}
    />
  );
});

export default MillenniumChaosTransition;
