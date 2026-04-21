import { useEffect, useRef, useCallback } from 'react';

interface ParticleWord {
  text: string;
  side: 'left' | 'right';
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  alpha: number;
  scale: number;
  velocityX: number;
  velocityY: number;
  orbitAngle: number;
  orbitSpeed: number;
  orbitRadius: number;
  pulsePhase: number;
  color: string;
  state: 'idle' | 'charging' | 'fired' | 'impact';
  trail: { x: number; y: number; alpha: number }[];
}

interface MiniParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  color: string;
}

interface StreamLine {
  x: number;
  y: number;
  height: number;
  alpha: number;
  speed: number;
}

export default function ParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<ParticleWord[]>([]);
  const miniParticlesRef = useRef<MiniParticle[]>([]);
  const streamLinesRef = useRef<StreamLine[]>([]);
  const stateRef = useRef<'idle' | 'charging' | 'barrage'>('idle');
  const animFrameRef = useRef<number>(0);
  const phaseTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const windowScale = typeof window !== 'undefined' ? window.innerWidth / 1920 : 1;

  const initParticleWord = useCallback((text: string, side: 'left' | 'right', x: number, y: number): ParticleWord => ({
    text,
    side,
    x,
    y,
    baseX: x,
    baseY: y,
    alpha: 0,
    scale: 0.8,
    velocityX: 0,
    velocityY: 0,
    orbitAngle: Math.random() * Math.PI * 2,
    orbitSpeed: (Math.random() - 0.5) * 0.08,
    orbitRadius: 15 + Math.random() * 20,
    pulsePhase: Math.random() * Math.PI * 2,
    color: side === 'left' ? '#E63946' : '#FFD166',
    state: 'idle',
    trail: [],
  }), []);

  const createImpact = useCallback((x: number, y: number, color: string) => {
    for (let i = 0; i < 15; i++) {
      const angle = (Math.PI * 2 * i) / 15;
      const speed = (Math.random() * 3 + 1) * windowScale;
      miniParticlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        decay: 0.02 + Math.random() * 0.03,
        color,
      });
    }
  }, [windowScale]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize stream lines
    const streamCount = 3;
    streamLinesRef.current = [];
    for (let i = 0; i < streamCount; i++) {
      streamLinesRef.current.push({
        x: canvas.width * 0.1 + (canvas.width * 0.8 / streamCount) * i,
        y: 0,
        height: canvas.height,
        alpha: 0.05 + Math.random() * 0.05,
        speed: 0.5 + Math.random() * 0.5,
      });
    }

    // Phase cycle
    const startPhaseCycle = () => {
      // Start with charging
      stateRef.current = 'charging';

      // Generate particles from argument texts
      const leftTexts = ['安全', '监管', '限制', '风险', '审查', '保护'];
      const rightTexts = ['开源', '效率', '增长', '创新', '竞争', '自由'];

      particlesRef.current = [];
      const leftCount = 8;
      const rightCount = 8;

      for (let i = 0; i < leftCount; i++) {
        const text = leftTexts[i % leftTexts.length];
        const px = canvas.width * 0.15 + Math.random() * canvas.width * 0.2;
        const py = canvas.height * 0.1 + Math.random() * canvas.height * 0.8;
        particlesRef.current.push(initParticleWord(text, 'left', px, py));
      }

      for (let i = 0; i < rightCount; i++) {
        const text = rightTexts[i % rightTexts.length];
        const px = canvas.width * 0.65 + Math.random() * canvas.width * 0.2;
        const py = canvas.height * 0.1 + Math.random() * canvas.height * 0.8;
        particlesRef.current.push(initParticleWord(text, 'right', px, py));
      }

      // After 3 seconds of charging, switch to barrage
      setTimeout(() => {
        stateRef.current = 'barrage';

        // Fire all charging particles
        particlesRef.current.forEach(p => {
          if (p.state === 'idle' || p.state === 'charging') {
            if (p.side === 'left') {
              p.velocityX = (Math.random() * 4 + 2) * windowScale;
              p.velocityY = (Math.random() - 0.5) * 2;
            } else {
              p.velocityX = -(Math.random() * 4 + 2) * windowScale;
              p.velocityY = (Math.random() - 0.5) * 2;
            }
            p.state = 'fired';
          }
        });

        // Barrage lasts 3 seconds, then restart cycle
        setTimeout(() => {
          particlesRef.current = [];
          miniParticlesRef.current = [];
          stateRef.current = 'idle';
        }, 3000);
      }, 3000);
    };

    // Start cycle
    startPhaseCycle();
    phaseTimerRef.current = setInterval(startPhaseCycle, 9000);

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const state = stateRef.current;

      // Draw stream lines
      streamLinesRef.current.forEach(sl => {
        ctx.beginPath();
        ctx.moveTo(sl.x, 0);
        ctx.lineTo(sl.x, canvas.height);
        ctx.strokeStyle = `rgba(230, 57, 70, ${sl.alpha * 0.3})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Update and draw particles
      particlesRef.current.forEach(p => {
        if (state === 'charging') {
          // Orbiting behavior
          p.orbitAngle += p.orbitSpeed;
          const dx = Math.cos(p.orbitAngle) * p.orbitRadius;
          const dy = Math.sin(p.orbitAngle) * p.orbitRadius * 0.4;
          p.pulsePhase += 0.15;
          p.scale = 0.8 + Math.sin(p.pulsePhase) * 0.4;
          p.alpha = 0.4 + Math.sin(p.pulsePhase) * 0.3;
          p.x = p.baseX + dx;
          p.y = p.baseY + dy;
          p.state = 'charging';
        } else if (state === 'barrage' && p.state === 'fired') {
          // Movement
          p.x += p.velocityX;
          p.y += p.velocityY;

          // Trail
          p.trail.push({ x: p.x, y: p.y, alpha: 0.6 });
          if (p.trail.length > 8) p.trail.shift();
          p.trail.forEach(t => { t.alpha -= 0.08; });
          p.trail = p.trail.filter(t => t.alpha > 0);

          // Collision detection
          const collisionX = p.side === 'left' ? canvas.width * 0.45 : canvas.width * 0.55;
          const hasCrossed = p.side === 'left'
            ? p.x >= collisionX && p.x - p.velocityX < collisionX
            : p.x <= collisionX && p.x - p.velocityX > collisionX;

          if (hasCrossed) {
            createImpact(p.x, p.y, p.color);
            p.velocityX *= -0.3;
            p.state = 'impact';
          }

          // Scale and alpha for fired particles
          p.scale = 1;
          p.alpha = Math.min(1, p.alpha + 0.05);
        }

        // Draw trail
        if (p.trail.length > 1) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          p.trail.forEach((t, i) => {
            if (i === 0) return;
            ctx.beginPath();
            ctx.moveTo(p.trail[i - 1].x, p.trail[i - 1].y);
            ctx.lineTo(t.x, t.y);
            ctx.strokeStyle = p.color + Math.floor(t.alpha * 255).toString(16).padStart(2, '0');
            ctx.lineWidth = 2 * p.scale;
            ctx.stroke();
          });
          ctx.restore();
        }

        // Draw text particle
        if (p.alpha > 0.05) {
          ctx.save();
          ctx.globalCompositeOperation = 'source-over';
          ctx.font = `bold ${14 * p.scale}px "Noto Sans SC", sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.shadowBlur = 12;
          ctx.shadowColor = p.color;
          ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2, '0');
          ctx.fillText(p.text, p.x, p.y);
          ctx.restore();
        }
      });

      // Update and draw mini particles (impact sparks)
      miniParticlesRef.current = miniParticlesRef.current.filter(mp => {
        mp.x += mp.vx;
        mp.y += mp.vy;
        mp.life -= mp.decay;

        if (mp.life <= 0) return false;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.beginPath();
        ctx.arc(mp.x, mp.y, 2 * mp.life, 0, Math.PI * 2);
        ctx.fillStyle = mp.color + Math.floor(mp.life * 255).toString(16).padStart(2, '0');
        ctx.fill();
        ctx.restore();

        return true;
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animFrameRef.current);
      if (phaseTimerRef.current) clearInterval(phaseTimerRef.current);
    };
  }, [initParticleWord, createImpact, windowScale]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 5 }}
    />
  );
}
