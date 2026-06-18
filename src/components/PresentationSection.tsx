import { useEffect, useRef, useState } from 'react';
import { Glasses, Brain, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Glasses,
    title: 'Expérience immersive',
    description: 'Des voyages temporels qui vous plongent au cœur de l\'histoire. Chaque détail est recréé pour une authenticité totale.',
    accent: 'text-neon-purple',
    bg: 'bg-neon-purple/10',
    border: 'border-neon-purple/20',
  },
  {
    icon: Brain,
    title: 'Conseils IA personnalisés',
    description: 'Notre intelligence artificielle Chronos analyse vos préférences et vous recommande la destination parfaite.',
    accent: 'text-neon-blue',
    bg: 'bg-neon-blue/10',
    border: 'border-neon-blue/20',
  },
  {
    icon: ShieldCheck,
    title: 'Sécurité temporelle garantie',
    description: 'Protocoles avancés, capsules certifiées, assurances complètes. Votre sécurité est notre priorité absolue.',
    accent: 'text-gold-400',
    bg: 'bg-gold-400/10',
    border: 'border-gold-400/20',
  },
];

export default function PresentationSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="presentation" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-20">
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4 block">À propos</span>
            <h2 className="section-heading text-white mb-6">TimeTravel Agency</h2>
          </div>
          <div className={`transition-all duration-700 delay-150 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
              Une agence de voyage temporel de luxe, dédiée à ceux qui rêvent d'explorer l'histoire en personne. De la Belle Époque à la préhistoire, chaque voyage est une expérience inoubliable, conçue avec une précision absolue.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className={`card p-8 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${200 + i * 150}ms` }}>
                <div className={`w-14 h-14 rounded-2xl ${feature.bg} ${feature.border} border flex items-center justify-center mb-6`}>
                  <Icon className={`w-7 h-7 ${feature.accent}`} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-white/50 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
