import { useEffect, useRef, useState } from 'react';
import { destinations, Destination } from '../data';
import { Calendar, ArrowRight, Shield, Compass, Sparkles, X } from 'lucide-react';

function getAdventureLabel(level: number) {
  return ['', 'Sécurisé', 'Accessible', 'Modéré', 'Aventureux', 'Extrême'][level] ?? 'Inconnu';
}

function getAdventureColor(level: number) {
  if (level <= 1) return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
  if (level <= 2) return 'bg-neon-blue/20 text-neon-blue border-neon-blue/30';
  if (level <= 3) return 'bg-gold-400/20 text-gold-400 border-gold-400/30';
  if (level <= 4) return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
  return 'bg-red-500/20 text-red-400 border-red-500/30';
}

function DestinationCard({ destination, onDiscover, index, visible }: { destination: Destination; onDiscover: (d: Destination) => void; index: number; visible: boolean }) {
  return (
    <div className={`group card transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${200 + index * 200}ms` }}>
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <img src={destination.imageUrl} alt={destination.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-dark-900/80 border backdrop-blur-sm" style={{ borderColor: `${destination.accentColor}40`, color: destination.accentColor }}>
            <Calendar className="w-3 h-3" />
            {destination.year}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <span className="text-xs font-medium text-white/50 uppercase tracking-wider">{destination.era}</span>
          <h3 className="font-display text-xl md:text-2xl font-semibold text-white mt-1">{destination.name}</h3>
        </div>
      </div>
      <div className="p-6">
        <p className="text-white/60 text-sm leading-relaxed mb-5">{destination.shortDescription}</p>
        <div className="flex items-center justify-between mb-5">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${getAdventureColor(destination.adventureLevel)}`}>
            <Shield className="w-3 h-3" />
            {getAdventureLabel(destination.adventureLevel)}
          </span>
          <span className="font-display text-lg font-bold text-gold-400">{destination.price}</span>
        </div>
        <button onClick={() => onDiscover(destination)} className="w-full btn-neon group/btn justify-center">
          Découvrir
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>
    </div>
  );
}

function DestinationDetail({ destination, onClose }: { destination: Destination; onClose: () => void }) {
  return (
    <div className="animate-fade-in">
      <div className="card overflow-hidden">
        <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
          <img src={destination.imageUrl} alt={destination.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />
          <div className="absolute top-4 right-4">
            <button onClick={onClose} className="w-10 h-10 rounded-full bg-dark-900/80 border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-dark-900 transition-all cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute bottom-6 left-6 right-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-dark-900/80 border backdrop-blur-sm mb-3" style={{ borderColor: `${destination.accentColor}40`, color: destination.accentColor }}>
              <Calendar className="w-3 h-3" />
              {destination.year}
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">{destination.name}</h2>
            <p className="text-white/60 mt-1">{destination.era}</p>
          </div>
        </div>
        <div className="p-6 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h3 className="font-display text-xl font-semibold text-white mb-4">Description immersive</h3>
              <p className="text-white/60 leading-relaxed mb-8">{destination.fullDescription}</p>
              <h3 className="font-display text-xl font-semibold text-white mb-4">Activités proposées</h3>
              <ul className="space-y-3">
                {destination.activities.map((activity) => (
                  <li key={activity} className="flex items-start gap-3 text-white/60">
                    <Sparkles className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: destination.accentColor }} />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <div className="glass p-6 rounded-xl">
                <h3 className="font-display text-xl font-semibold text-white mb-4">Informations</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Compass className="w-5 h-5 text-neon-purple mt-0.5" />
                    <div>
                      <span className="text-xs text-white/40 uppercase tracking-wider">Niveau d'aventure</span>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className={`w-6 h-2 rounded-full ${i < destination.adventureLevel ? 'bg-neon-purple' : 'bg-white/10'}`} />
                          ))}
                        </div>
                        <span className="text-sm font-medium text-white">{destination.adventureLevel}/5</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-white/40 uppercase tracking-wider">Conseillé pour</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {destination.recommendedFor.map((r) => (
                        <span key={r} className="px-3 py-1 rounded-full text-xs font-medium bg-neon-purple/10 text-neon-purple border border-neon-purple/20">{r}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="glass p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-white/50">Prix du voyage</span>
                  <span className="font-display text-2xl font-bold text-gold-400">{destination.price}</span>
                </div>
                <p className="text-xs text-white/40 mb-4">Inclut le transport temporel, l'hébergement, les repas et les activités.</p>
                <button onClick={() => { document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' }); onClose(); }} className="w-full btn-primary justify-center">
                  Pré-réserver ce voyage
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DestinationsSection() {
  const [selected, setSelected] = useState<Destination | null>(null);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="destinations" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-20">
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <span className="text-neon-purple text-sm font-semibold tracking-widest uppercase mb-4 block">Destinations</span>
            <h2 className="section-heading text-white mb-6">Choisissez votre époque</h2>
          </div>
          <div className={`transition-all duration-700 delay-150 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">Trois époques exceptionnelles, soigneusement sélectionnées pour vous offrir une expérience inoubliable.</p>
          </div>
        </div>

        {selected ? (
          <DestinationDetail destination={selected} onClose={() => setSelected(null)} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {destinations.map((dest, i) => (
              <DestinationCard key={dest.id} destination={dest} onDiscover={setSelected} index={i} visible={visible} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
