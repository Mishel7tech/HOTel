import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../lib/gsap';

interface SteamPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  wobblePhase: number;
  wobbleFreq: number;
}

interface SealPosition {
  rightPx: number;
  bottomPx: number;
  visible: boolean;
}

const SOURCE_WIDTH = 1280;
const SOURCE_HEIGHT = 720;
// Exact coordinates of the bottom-right watermark inside the 16:9 Scene 01 asset
const WATERMARK_NORM_X = 0.906;
const WATERMARK_NORM_Y = 0.832;

function computeCoverPosition(vw: number, vh: number): SealPosition {
  if (vw <= 0 || vh <= 0) {
    return { rightPx: 72, bottomPx: 118, visible: true };
  }

  const scale = Math.max(vw / SOURCE_WIDTH, vh / SOURCE_HEIGHT);
  const drawW = SOURCE_WIDTH * scale;
  const drawH = SOURCE_HEIGHT * scale;
  const offsetX = (vw - drawW) / 2;
  const offsetY = (vh - drawH) / 2;

  const markX = offsetX + drawW * WATERMARK_NORM_X;
  const markY = offsetY + drawH * WATERMARK_NORM_Y;

  const rightPx = vw - markX;
  const bottomPx = vh - markY;

  // On narrow portrait mobile viewports, the 16:9 right edge is cropped off-screen;
  // anchor gently above the mobile bottom progress bar only when on-screen.
  const isOnScreen = markX >= vw * 0.45 && markX <= vw - 24 && markY <= vh - 42;
  if (!isOnScreen) {
    return {
      rightPx: 22,
      bottomPx: 88,
      visible: vw >= 640,
    };
  }

  return {
    rightPx: Math.max(44, rightPx),
    bottomPx: Math.max(96, bottomPx),
    visible: true,
  };
}

/**
 * Small looping animated chai glass with continuously rising steam wisps,
 * precisely positioned to mask the bottom-right video watermark while adding
 * a subtle GIF-like tactile brand signature.
 */
export function ChaiSteamSeal() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pos, setPos] = useState<SealPosition>(() =>
    typeof window !== 'undefined'
      ? computeCoverPosition(window.innerWidth, window.innerHeight)
      : { rightPx: 96, bottomPx: 128, visible: true }
  );

  useEffect(() => {
    const updatePosition = () => {
      setPos(computeCoverPosition(window.innerWidth, window.innerHeight));
    };
    updatePosition();
    window.addEventListener('resize', updatePosition, { passive: true });
    return () => window.removeEventListener('resize', updatePosition);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !pos.visible) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    const cssW = 92;
    const cssH = 112;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = cssW * dpr;
    canvas.height = cssH * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cupCenterX = cssW * 0.5;
    const cupTopY = cssH * 0.54;
    const cupBottomY = cssH * 0.89;
    const topHalfW = 15.5;
    const bottomHalfW = 11;

    const spawnPuff = (presetProgress = 0): SteamPuff => {
      const maxLife = 1.65 + Math.random() * 0.95;
      const life = presetProgress * maxLife;
      const spreadX = (Math.random() - 0.5) * 18;
      return {
        x: cupCenterX + spreadX,
        y: cupTopY - 2 - presetProgress * 44,
        vx: (Math.random() - 0.5) * 5,
        vy: -(24 + Math.random() * 14),
        radius: 5 + Math.random() * 5 + presetProgress * 7,
        alpha: 0.22 + Math.random() * 0.16,
        life,
        maxLife,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleFreq: 2.4 + Math.random() * 1.8,
      };
    };

    const puffs: SteamPuff[] = Array.from({ length: 18 }, (_, i) =>
      spawnPuff(i / 18)
    );

    const drawChaiGlass = (t: number) => {
      // Soft ambient golden aura under glass
      const glow = ctx.createRadialGradient(
        cupCenterX,
        cupTopY + 12,
        2,
        cupCenterX,
        cupTopY + 12,
        36
      );
      glow.addColorStop(0, 'rgba(214, 174, 112, 0.22)');
      glow.addColorStop(0.6, 'rgba(184, 121, 53, 0.08)');
      glow.addColorStop(1, 'rgba(9, 8, 7, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 26, cssW, cssH - 26);

      // Glass outer silhouette path
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cupCenterX - topHalfW, cupTopY);
      ctx.lineTo(cupCenterX + topHalfW, cupTopY);
      ctx.lineTo(cupCenterX + bottomHalfW, cupBottomY - 3);
      ctx.quadraticCurveTo(
        cupCenterX + bottomHalfW,
        cupBottomY,
        cupCenterX + bottomHalfW - 3,
        cupBottomY
      );
      ctx.lineTo(cupCenterX - bottomHalfW + 3, cupBottomY);
      ctx.quadraticCurveTo(
        cupCenterX - bottomHalfW,
        cupBottomY,
        cupCenterX - bottomHalfW,
        cupBottomY - 3
      );
      ctx.closePath();

      // Clip interior for warm masala chai liquid fill
      ctx.save();
      ctx.clip();

      const fillTopY = cupTopY + 6.5;
      const chaiGrad = ctx.createLinearGradient(0, fillTopY, 0, cupBottomY);
      chaiGrad.addColorStop(0, '#D49A56');
      chaiGrad.addColorStop(0.28, '#B87935');
      chaiGrad.addColorStop(0.75, '#76431D');
      chaiGrad.addColorStop(1, '#3D2010');
      ctx.fillStyle = chaiGrad;
      ctx.fillRect(
        cupCenterX - topHalfW,
        fillTopY,
        topHalfW * 2,
        cupBottomY - fillTopY
      );

      // Subtle animated liquid shimmer & flutes (cutting chai glass facets)
      const ripple = Math.sin(t * 2.2) * 1.1;
      for (let f = -2; f <= 2; f++) {
        const fluteXTop = cupCenterX + f * 5.2;
        const fluteXBottom = cupCenterX + f * 3.7;
        ctx.beginPath();
        ctx.moveTo(fluteXTop, fillTopY + 1);
        ctx.lineTo(fluteXBottom, cupBottomY - 4);
        ctx.strokeStyle =
          f === -1
            ? 'rgba(245, 235, 221, 0.22)'
            : 'rgba(33, 20, 15, 0.28)';
        ctx.lineWidth = f === -1 ? 1.4 : 1.1;
        ctx.stroke();
      }

      // Creamy spiced tea meniscus / foam crest
      ctx.beginPath();
      ctx.ellipse(
        cupCenterX,
        fillTopY + ripple * 0.35,
        topHalfW - 1.2,
        3.2,
        0,
        0,
        Math.PI * 2
      );
      const foamGrad = ctx.createRadialGradient(
        cupCenterX - 3,
        fillTopY,
        1,
        cupCenterX,
        fillTopY,
        topHalfW
      );
      foamGrad.addColorStop(0, '#F5EBDD');
      foamGrad.addColorStop(0.55, '#E3C08C');
      foamGrad.addColorStop(1, '#B87935');
      ctx.fillStyle = foamGrad;
      ctx.fill();

      ctx.restore();

      // Champagne gold glass outline + heavy fluted base
      ctx.strokeStyle = 'rgba(214, 174, 112, 0.85)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Elliptical top glass rim highlight
      ctx.beginPath();
      ctx.ellipse(cupCenterX, cupTopY, topHalfW, 3.2, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(245, 235, 221, 0.72)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Specular vertical rim gleam
      ctx.beginPath();
      ctx.moveTo(cupCenterX - topHalfW + 3.2, cupTopY + 3.5);
      ctx.lineTo(cupCenterX - bottomHalfW + 2.4, cupBottomY - 5);
      ctx.strokeStyle = 'rgba(245, 235, 221, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Base glass thickness band
      ctx.beginPath();
      ctx.moveTo(cupCenterX - bottomHalfW + 1.5, cupBottomY - 4);
      ctx.lineTo(cupCenterX + bottomHalfW - 1.5, cupBottomY - 4);
      ctx.strokeStyle = 'rgba(214, 174, 112, 0.45)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    };

    const drawSteam = (t: number, dt: number) => {
      // Soft layered organic curling steam tendrils (gif-like smooth wisps)
      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        if (!reduced) {
          p.life += dt;
          if (p.life >= p.maxLife) {
            puffs[i] = spawnPuff(0);
            continue;
          }
          const progress = p.life / p.maxLife;
          const sway =
            Math.sin(t * p.wobbleFreq + p.wobblePhase + progress * 3.8) * 14;
          p.x += (p.vx + sway) * dt;
          p.y += p.vy * dt;
        }

        const progress = Math.max(0, Math.min(1, p.life / p.maxLife));
        const fadeIn = Math.min(1, progress / 0.18);
        const fadeOutBase = Math.max(0, (progress - 0.15) / 0.85);
        const fadeOut = Math.max(0, 1 - Math.pow(fadeOutBase, 1.35));
        const opacity = p.alpha * fadeIn * fadeOut;
        if (!Number.isFinite(opacity) || opacity <= 0.005) continue;

        const r = Math.max(0.5, p.radius * (0.75 + progress * 1.15));
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        grad.addColorStop(0, `rgba(245, 235, 221, ${Math.min(1, opacity * 0.9).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(214, 174, 112, ${Math.min(1, opacity * 0.48).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(214, 174, 112, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Delicate curling ribbon wisps rising right off the chai foam
      for (let strand = 0; strand < 3; strand++) {
        const phaseOffset = strand * 2.1;
        const baseOffset = (strand - 1) * 5.2;
        ctx.beginPath();
        for (let step = 0; step <= 18; step++) {
          const frac = step / 18;
          const y = cupTopY + 2 - frac * 46;
          const wave =
            Math.sin(frac * 5.4 - t * 2.8 + phaseOffset) * (2.5 + frac * 5.2);
          const x = cupCenterX + baseOffset + wave;
          if (step === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const strandGrad = ctx.createLinearGradient(0, cupTopY, 0, cupTopY - 46);
        strandGrad.addColorStop(0, 'rgba(245, 235, 221, 0)');
        strandGrad.addColorStop(0.22, 'rgba(245, 235, 221, 0.34)');
        strandGrad.addColorStop(0.7, 'rgba(214, 174, 112, 0.16)');
        strandGrad.addColorStop(1, 'rgba(214, 174, 112, 0)');
        ctx.strokeStyle = strandGrad;
        ctx.lineWidth = 1.65;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    };

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, cssW, cssH);
      drawChaiGlass(t);
      drawSteam(t, dt);

      if (!reduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [pos.visible]);

  if (!pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        right: `${pos.rightPx.toFixed(1)}px`,
        bottom: `${pos.bottomPx.toFixed(1)}px`,
        transform: 'translate(50%, 50%)',
      }}
      className="pointer-events-none absolute z-30 flex items-center justify-center"
    >
      {/* Feathered obsidian aura cleanly masks the underlying video corner watermark */}
      <div
        className="absolute h-28 w-28 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(9,8,7,0.98) 0%, rgba(9,8,7,0.92) 34%, rgba(9,8,7,0.58) 58%, rgba(9,8,7,0) 78%)',
        }}
      />
      <canvas
        ref={canvasRef}
        className="relative h-[112px] w-[92px] -translate-y-2.5"
      />
    </div>
  );
}
