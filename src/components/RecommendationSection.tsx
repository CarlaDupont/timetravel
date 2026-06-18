import { useEffect, useRef, useState }  from 'react';
import { quizQuestions, destinations } from '../data';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

function computeResult(answers: Record<string, string>) {
  const scores: Record<string, number> = { paris1889: 0, cretace: 0, florence1504: 0 };
  for (const question of quizQuestions) {
    const option = question.options.find((o) => o.value === answers[question.id]);
    if (option) {
      for (const [id, score] of Object.entries(option.scores)) {
        scores[id] = (scores[id] ?? 0) + score;
      }
    }
  }
  const winnerId = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return { winner: destinations.find((d) => d.id === winnerId), scores };
}

const explanations: Record<string, string> = {
  paris1889: 'Vous semblez apprécier l\'élégance, la culture et les expériences raffinées. Paris 1889 est taillé sur mesure — galas, cafés artistiques, inauguration de la Tour Eiffel.',
  cretace: 'Vous êtes un aventurier dans l\'âme, attiré par le sauvage et l\'inconnu. Le Crétacé est votre terrain de jeu — dinosaures, forêts primaires et adrénaline pure.',
  florence1504: 'Intellectuel et passionné d\'art, vous vous retrouvez dans la Renaissance. Florence 1504 vous offre un voyage au cœur de la créativité et du génie humain.',
};

export default function RecommendationSection() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const question = quizQuestions[step - 1];

  function selectOption(value: string) {
    const next = { ...answers, [question.id]: value };
    setAnswers(next);
    if (step < quizQuestions.length) {
      setTimeout(() => setStep(step + 1), 200);
    } else {
      setTimeout(() => setFinished(true), 300);
    }
  }

  function reset() {
    setStep(1);
    setAnswers({});
    setFinished(false);
  }

  const result = finished ? computeResult(answers) : null;

  return (
    <section id="assistant" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-1' : 'opacity-0 translate-y-5'}`}>
            <span className="text-neon-blue text-sm font-semibold tracking-widest uppercase mb-4 block">Recommandation personnalisée</span>
            <h2 className="section-heading text-white mb-4">Trouvez votre destination idéale</h2>
          </div>
          <div className={`transition-all duration-700 delay-150 ${visible ? 'opacity-100 translate-y-1' : 'opacity-0 translate-y-5'}`}>
            <p className="text-white/60 text-lg leading-relaxed">Répondez à 4 questions et notre IA vous recommande la destination qui vous correspond.</p>
          </div>
        </div>

        <div className={`card p-8 md:p-10 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-1' : 'opacity-0 translate-y-5'}`}>
          {!finished ? (
            <>
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm font-medium text-neon-purple">Question {step} / {quizQuestions.length}</span>
                <div className="flex gap-1.5">
                  {quizQuestions.map((_, i) => (
                    <div key={i} className={`h-1.5 w-10 rounded-full transition-all duration-500 ${i < step ? 'bg-neon-purple' : i === step ? 'bg-neon-blue' : 'bg-white/10'}`} />
                  ))}
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-8">{question.question}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {question.options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => selectOption(option.value)}
                    className={`p-5 rounded-xl text-left border transition-all duration-300 cursor-pointer group ${answers[question.id] === option.value ? 'bg-neon-purple/20 border-neon-purple text-white' : 'bg-white/3 border-white/10 text-white/70 hover:bg-neon-purple/10 hover:border-neon-purple/40 hover:text-white'}`}
                  >
                    <span className="font-medium">{option.label}</span>
                  </button>
                ))}
              </div>
            </>
          ) : result && result.winner ? (
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Notre recommandation pour vous
              </div>
              <div className="card overflow-hidden mb-8">
                <div className="relative h-48 overflow-hidden">
                  <img src={result.winner.imageUrl} alt={result.winner.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <p className="text-white/60 text-sm">{result.winner.era}</p>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-white">{result.winner.name}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-white/70 leading-relaxed mb-4">{explanations[result.winner.id]}</p>
                  <p className="text-white/50 text-sm">{result.winner.shortDescription}</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })} className="btn-primary justify-center">
                  Pré-réserver {result.winner.name}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={reset} className="btn-ghost justify-center">
                  <RotateCcw className="w-4 h-4" />
                  Recommencer
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
