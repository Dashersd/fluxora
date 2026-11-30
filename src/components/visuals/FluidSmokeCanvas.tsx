import { useEffect, useRef, type PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import type { AuraKey } from "../../types/fluxora";

interface FluidSmokeCanvasProps {
  auraKey: AuraKey;
  className?: string;
}

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  phase: number;
}

const AURA_PALETTES: Record<
  AuraKey,
  { primary: [number, number, number]; secondary: [number, number, number]; viscosity: number }
> = {
  woody: {
    primary: [212, 163, 102],
    secondary: [148, 82, 34],
    viscosity: 0.965,
  },
  floral: {
    primary: [172, 128, 208],
    secondary: [98, 62, 142],
    viscosity: 0.972,
  },
  fresh: {
    primary: [102, 166, 218],
    secondary: [44, 96, 154],
    viscosity: 0.958,
  },
  spicy: {
    primary: [204, 96, 70],
    secondary: [132, 46, 32],
    viscosity: 0.96,
  },
};

export function FluidSmokeCanvas({
  auraKey,
  className = "",
}: FluidSmokeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion() ?? false;
  const targetAuraRef = useRef<AuraKey>(auraKey);
  const pointerRef = useRef({ x: 0.5, y: 0.5, vx: 0, vy: 0, active: false });

  useEffect(() => {
    targetAuraRef.current = auraKey;
  }, [auraKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 360;
    let height = 360;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(240, Math.round(rect.width || 360));
      height = Math.max(240, Math.round(rect.height || 360));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const spawnParticle = (initial = false): SmokeParticle => {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * width * 0.24;
      const maxLife = 180 + Math.random() * 190;
      return {
        x: width * 0.5 + Math.cos(angle) * dist,
        y: height * (initial ? 0.25 + Math.random() * 0.55 : 0.62 + Math.random() * 0.16),
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(0.18 + Math.random() * 0.35),
        radius: width * (0.16 + Math.random() * 0.18),
        life: initial ? Math.random() * maxLife : 0,
        maxLife,
        phase: Math.random() * Math.PI * 2,
      };
    };

    const particles: SmokeParticle[] = Array.from({ length: 28 }, () =>
      spawnParticle(true)
    );

    const currentPrimary: [number, number, number] = [
      ...AURA_PALETTES[targetAuraRef.current].primary,
    ];
    const currentSecondary: [number, number, number] = [
      ...AURA_PALETTES[targetAuraRef.current].secondary,
    ];

    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    let rafId = 0;
    let tick = 0;

    const drawFrame = (isStatic: boolean) => {
      const palette = AURA_PALETTES[targetAuraRef.current];
      const lerpFactor = isStatic ? 1 : 0.045;
      for (let c = 0; c < 3; c++) {
        currentPrimary[c] += (palette.primary[c] - currentPrimary[c]) * lerpFactor;
        currentSecondary[c] += (palette.secondary[c] - currentSecondary[c]) * lerpFactor;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "screen";

      // Soft central ember core
      const coreGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        width * 0.04,
        width * 0.5,
        height * 0.5,
        width * 0.48
      );
      coreGrad.addColorStop(
        0,
        `rgba(${Math.round(currentPrimary[0])}, ${Math.round(currentPrimary[1])}, ${Math.round(currentPrimary[2])}, 0.28)`
      );
      coreGrad.addColorStop(
        0.55,
        `rgba(${Math.round(currentSecondary[0])}, ${Math.round(currentSecondary[1])}, ${Math.round(currentSecondary[2])}, 0.12)`
      );
      coreGrad.addColorStop(1, "rgba(7, 7, 10, 0)");
      ctx.fillStyle = coreGrad;
      ctx.fillRect(0, 0, width, height);

      const ptr = pointerRef.current;
      const ptrPxX = ptr.x * width;
      const ptrPxY = ptr.y * height;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!isStatic) {
          p.life += 1;
          if (p.life >= p.maxLife) {
            particles[i] = spawnParticle(false);
            continue;
          }

          // Smooth curl-like organic drift
          const nx = p.x / width;
          const ny = p.y / height;
          const curlX =
            Math.sin(ny * 5.2 + tick * 0.011 + p.phase) * 0.045 +
            Math.cos(nx * 4.1 - tick * 0.008) * 0.025;
          const curlY =
            Math.cos(nx * 5.0 + tick * 0.009 + p.phase) * 0.03 - 0.016;

          p.vx = (p.vx + curlX) * palette.viscosity;
          p.vy = (p.vy + curlY) * palette.viscosity;

          // Gentle attraction toward center so plumes remain sculptural
          p.vx += (width * 0.5 - p.x) * 0.00018;
          p.vy += (height * 0.48 - p.y) * 0.00012;

          // Subtle pointer swirl impulse
          if (ptr.active) {
            const dx = p.x - ptrPxX;
            const dy = p.y - ptrPxY;
            const distSq = dx * dx + dy * dy;
            const influenceRadius = width * 0.36;
            if (distSq < influenceRadius * influenceRadius && distSq > 4) {
              const dist = Math.sqrt(distSq);
              const strength = (1 - dist / influenceRadius) * 0.24;
              p.vx += (dx / dist) * strength + ptr.vx * 0.05;
              p.vy += (dy / dist) * strength + ptr.vy * 0.05;
            }
          }

          p.x += p.vx;
          p.y += p.vy;
        }

        const lifeNorm = p.life / p.maxLife;
        const envelope = Math.sin(lifeNorm * Math.PI);
        const alpha = envelope * 0.17;
        const r = p.radius * (0.85 + lifeNorm * 0.45);
        const mix = (i % 3) / 2;
        const cr = Math.round(currentPrimary[0] * (1 - mix * 0.45) + currentSecondary[0] * mix * 0.45);
        const cg = Math.round(currentPrimary[1] * (1 - mix * 0.45) + currentSecondary[1] * mix * 0.45);
        const cb = Math.round(currentPrimary[2] * (1 - mix * 0.45) + currentSecondary[2] * mix * 0.45);

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(${cr}, ${cg}, ${cb}, ${(alpha * 0.4).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft circular mask feathering
      ctx.globalCompositeOperation = "destination-in";
      const maskGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        width * 0.18,
        width * 0.5,
        height * 0.5,
        width * 0.5
      );
      maskGrad.addColorStop(0, "rgba(255,255,255,1)");
      maskGrad.addColorStop(0.72, "rgba(255,255,255,0.85)");
      maskGrad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = maskGrad;
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";

      ptr.vx *= 0.88;
      ptr.vy *= 0.88;
    };

    if (reduce) {
      drawFrame(true);
    } else {
      const loop = () => {
        if (visible) {
          tick += 1;
          drawFrame(false);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();
    };
  }, [reduce, auraKey]);

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (reduce || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerRef.current.vx = (nx - pointerRef.current.x) * 18;
    pointerRef.current.vy = (ny - pointerRef.current.y) * 18;
    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`w-full h-full rounded-full ${className}`}
    />
  );
}
