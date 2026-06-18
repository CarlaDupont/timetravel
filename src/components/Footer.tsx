import { Clock, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <Clock className="w-6 h-6 text-gold-400" />
            <span className="font-display text-lg font-semibold text-white tracking-wider">TimeTravel <span className="text-gold-400">Agency</span></span>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm text-white/40 leading-relaxed">Projet pédagogique réalisé avec l'aide d'outils d'intelligence artificielle.</p>
            <p className="text-xs text-white/25 mt-2">TimeTravel Agency — Voyagez dans le temps. Tous droits réservés.</p>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">Crédits : Images Unsplash · Icônes Lucide React · Typographie Google Fonts (Cinzel, Inter)</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors cursor-pointer">
            Retour en haut
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
