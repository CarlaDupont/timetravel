import { useEffect, useRef } from 'react';
import { ChevronDown, Zap } from 'lucide-react';

function StarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId = 0;

    type Star = { x: number; y: number; r: number; o: number; speed: number };
    let stars: Star[] = [];

    function init() {
      const w = (canvas!.width = window.innerWidth);
      const h = (canvas!.height = window.innerHeight);
      const count = Math.floor((w * h) / 7000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.3,
        o: Math.random(),
        speed: Math.random() * 0.007 + 0.002,
      }));
    }

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.o += s.speed;
        if (s.o > 1 || s.o < 0) s.speed = -s.speed;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,210,255,${Math.abs(s.o) * 0.7})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    }

    init();
    draw();
    window.addEventListener('resize', init);
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', init); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

export default function HeroSection() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <StarCanvas />

      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-900/80 to-dark-900" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(176,111,255,0.12) 0%, transparent 70%)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 40% at 80% 60%, rgba(93,168,255,0.08) 0%, transparent 60%)' }} />

      {/* Decorative rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-neon-purple/8 rounded-full animate-pulse-glow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] border border-neon-blue/8 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] border border-gold-400/8 rounded-full pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon-purple/30 bg-neon-purple/5 text-neon-purple text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-neon-purple animate-pulse" />
          Voyages temporels premium
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          Explorez l'histoire.
          <br />
          <span className="text-gradient-gold">Réinventez votre voyage.</span>
        </h1>

        <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
          Découvrez des destinations temporelles uniques guidées par une intelligence artificielle spécialisée. Chaque époque est une porte ouverte sur l'extraordinaire.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Explorer les destinations
            <ChevronDown className="w-4 h-4" />
          </button>
          <button
            onClick={() => document.getElementById('assistant')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-ghost"
          >
            <Zap className="w-4 h-4" />
            Parler à Chronos
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent" />
    </section>
  );
}
