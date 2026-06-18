import { useState, useEffect, useRef } from 'react';
import { destinations } from '../data';
import { Send, CheckCircle2, Calendar, Users, MapPin, Mail, User, MessageSquare } from 'lucide-react';

export default function BookingSection() {
  const [form, setForm] = useState({ name: '', email: '', destination: '', date: '', travelers: '1', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.destination || !form.date) return;
    setSubmitted(true);
  }

  return (
    <section id="reservation" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-1' : 'opacity-0 translate-y-5'}`}>
            <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4 block">Réservation</span>
            <h2 className="section-heading text-white mb-4">Pré-réservez votre voyage</h2>
          </div>
          <div className={`transition-all duration-700 delay-150 ${visible ? 'opacity-100 translate-y-1' : 'opacity-0 translate-y-5'}`}>
            <p className="text-white/60 text-lg leading-relaxed">Complétez ce formulaire pour pré-réserver votre aventure temporelle. Nous vous recontacterons sous 48 heures.</p>
          </div>
        </div>

        <div className={`card p-8 md:p-10 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-1' : 'opacity-0 translate-y-5'}`}>
          {submitted ? (
            <div className="text-center py-10 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-white mb-3">Pré-réservation envoyée</h3>
              <p className="text-white/60 leading-relaxed max-w-md mx-auto mb-6">
                Merci, <strong className="text-white">{form.name}</strong> ! Votre pré-réservation pour <strong className="text-white">{form.destination}</strong> a été enregistrée. Notre équipe vous recontactera sous 48 heures pour confirmer les détails de votre voyage temporel.
              </p>
              <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', destination: '', date: '', travelers: '1', message: '' }); }} className="btn-ghost">
                Nouvelle pré-réservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                    <User className="w-4 h-4 text-neon-purple" />
                    Nom complet
                  </label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Jean Dupont" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-neon-purple/60 focus:ring-1 focus:ring-neon-purple/30 transition-all" />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                    <Mail className="w-4 h-4 text-neon-purple" />
                    Email
                  </label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="jean@exemple.com" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-neon-purple/60 focus:ring-1 focus:ring-neon-purple/30 transition-all" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                    <MapPin className="w-4 h-4 text-neon-purple" />
                    Destination
                  </label>
                  <select name="destination" value={form.destination} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-neon-purple/60 focus:ring-1 focus:ring-neon-purple/30 transition-all appearance-none cursor-pointer">
                    <option value="" className="bg-dark-800 text-white/40">Choisir une destination</option>
                    {destinations.map((d) => (
                      <option key={d.id} value={d.name} className="bg-dark-800 text-white">{d.name} — {d.price}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                    <Calendar className="w-4 h-4 text-neon-purple" />
                    Date de départ
                  </label>
                  <input type="date" name="date" value={form.date} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-neon-purple/60 focus:ring-1 focus:ring-neon-purple/30 transition-all [color-scheme:dark]" />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                  <Users className="w-4 h-4 text-neon-purple" />
                  Nombre de voyageurs
                </label>
                <div className="flex items-center gap-3">
                  <input type="range" name="travelers" min="1" max="10" value={form.travelers} onChange={handleChange} className="flex-1 accent-neon-purple" />
                  <span className="w-12 text-center font-semibold text-white">{form.travelers}</span>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                  <MessageSquare className="w-4 h-4 text-neon-purple" />
                  Message (optionnel)
                </label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Précisez vos souhaits, questions ou besoins spéciaux..." className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-neon-purple/60 focus:ring-1 focus:ring-neon-purple/30 transition-all resize-none" />
              </div>

              <button type="submit" className="w-full btn-primary justify-center" disabled={!form.name || !form.email || !form.destination || !form.date}>
                <Send className="w-4 h-4" />
                Pré-réserver
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
