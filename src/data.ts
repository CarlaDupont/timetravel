export interface Destination {
  id: string;
  name: string;
  era: string;
  year: string;
  shortDescription: string;
  fullDescription: string;
  activities: string[];
  adventureLevel: 1 | 2 | 3 | 4 | 5;
  recommendedFor: string[];
  price: string;
  imageUrl: string;
  accentColor: string;
}

export const destinations: Destination[] = [
  {
    id: 'paris1889',
    name: 'Paris 1889',
    era: 'Belle Époque',
    year: '1889',
    shortDescription: 'Plongez dans la splendeur de l\'Exposition Universelle. La Tour Eiffel, les cafés, les arts et le Paris en plein essor.',
    fullDescription: 'Revivez l\'inauguration spectaculaire de la Tour Eiffel lors de l\'Exposition Universelle de 1889. Arpentez les grands boulevards, assistez à des galas dans les salons de l\'Élysée, savourez la vie bohème des cafés de Montmartre. Chaque coin de rue est un tableau vivant de l\'art nouveau, de la gastronomie d\'exception et de l\'effervescence culturelle parisienne.',
    activities: [
      'Dîner de gala au sommet de la Tour Eiffel',
      'Promenade dans les jardins de l\'Exposition Universelle',
      'Soirée au cabaret Le Moulin Rouge',
      'Visite de l\'atelier de Gustave Eiffel',
      'Cours de cuisine française avec un chef de l\'époque',
      'Balade en calèche le long des Champs-Élysées',
    ],
    adventureLevel: 1,
    recommendedFor: ['Culture', 'Art', 'Gastronomie', 'Romantisme'],
    price: '12 500 €',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop',
    accentColor: '#d4af37',
  },
  {
    id: 'cretace',
    name: 'Crétacé',
    era: '-65 millions d\'années',
    year: '-65 Ma',
    shortDescription: 'Trempez-vous dans la nature sauvage d\'avant l\'extinction. Dinosaures, forêts primaires et aventure ultime.',
    fullDescription: 'Aventurez-vous dans la période préhistorique la plus fascinante, juste avant l\'impact cosmique qui changea la face de la Terre. Observez les tyrannosaures dans leur habitat naturel, naviguez sur des rivières bordées de fougères géantes, et dormez sous un ciel étoilé où aucune ville n\'existe encore. C\'est une immersion totale dans la nature sauvage, loin de toute civilisation.',
    activities: [
      'Safari à pied encadré par des guides experts',
      'Observation des dinosaures herbivores',
      'Rafting sur une rivière préhistorique',
      'Campement dans une clairière sauvage',
      'Photographie des paysages de la fin du Crétacé',
      'Atelier de survie en milieu préhistorique',
    ],
    adventureLevel: 5,
    recommendedFor: ['Aventure', 'Nature', 'Exploration', 'Adrénaline'],
    price: '24 900 €',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=600&fit=crop',
    accentColor: '#5fffd4',
  },
  {
    id: 'florence1504',
    name: 'Florence 1504',
    era: 'Renaissance',
    year: '1504',
    shortDescription: 'Renaissance à son apogée. Michel-Ange, Léonard de Vinci, art et architecture qui ont changé le monde.',
    fullDescription: 'Voyagez au cœur de la Renaissance italienne, l\'année où le David de Michel-Ange fut dévoilé en grande pompe. Florence est le théâtre de l\'art, de la philosophie et de l\'innovation. Assistez à des ateliers de Léonard, flânez dans le Palazzo Vecchio, discutez avec des humanistes dans les jardins de la Villa Médicis. Chaque façade est une leçon d\'architecture, chaque conversation un dialogue d\'esprits.',
    activities: [
      'Visite de l\'atelier de Michel-Ange',
      'Cours de fresque avec un maître de la Renaissance',
      'Dîner dans les jardins de la Villa Médicis',
      'Concert de musique baroque dans la Cappella dei Pazzi',
      'Balade sur le Ponte Vecchio au coucher du soleil',
      'Atelier de sculpture sur marbre',
    ],
    adventureLevel: 2,
    recommendedFor: ['Art', 'Histoire', 'Architecture', 'Culture'],
    price: '14 800 €',
    imageUrl: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=800&h=600&fit=crop',
    accentColor: '#b06fff',
  },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: { value: string; label: string; scores: Record<string, number> }[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'experience',
    question: 'Quel type d\'expérience recherchez-vous ?',
    options: [
      { value: 'culture', label: 'Culture et art', scores: { paris1889: 3, florence1504: 3, cretace: 0 } },
      { value: 'adventure', label: 'Aventure et exploration', scores: { paris1889: 0, florence1504: 1, cretace: 3 } },
      { value: 'romance', label: 'Romance et élégance', scores: { paris1889: 3, florence1504: 2, cretace: 0 } },
      { value: 'extreme', label: 'Extrême et adrénaline', scores: { paris1889: 0, florence1504: 0, cretace: 3 } },
    ],
  },
  {
    id: 'ambiance',
    question: 'Quelle ambiance préférez-vous ?',
    options: [
      { value: 'elegant', label: 'Élégante et sophistiquée', scores: { paris1889: 3, florence1504: 2, cretace: 0 } },
      { value: 'wild', label: 'Sauvage et brute', scores: { paris1889: 0, florence1504: 0, cretace: 3 } },
      { value: 'intellectual', label: 'Intellectuelle et artistique', scores: { paris1889: 2, florence1504: 3, cretace: 0 } },
      { value: 'glamorous', label: 'Glamour et nocturne', scores: { paris1889: 3, florence1504: 1, cretace: 0 } },
    ],
  },
  {
    id: 'activity',
    question: 'Votre activité idéale ?',
    options: [
      { value: 'dining', label: 'Dîner d\'exception dans un lieu historique', scores: { paris1889: 3, florence1504: 2, cretace: 0 } },
      { value: 'exploration', label: 'Exploration dans un milieu inconnu', scores: { paris1889: 0, florence1504: 1, cretace: 3 } },
      { value: 'art', label: 'Découverte d\'œuvres d\'art majeures', scores: { paris1889: 2, florence1504: 3, cretace: 0 } },
      { value: 'nightlife', label: 'Vie nocturne et soirées', scores: { paris1889: 3, florence1504: 1, cretace: 0 } },
    ],
  },
  {
    id: 'level',
    question: 'Votre niveau d\'aventure ?',
    options: [
      { value: 'low', label: 'Faible — Je préfère la sécurité', scores: { paris1889: 3, florence1504: 3, cretace: 0 } },
      { value: 'medium', label: 'Modéré — J\'aime l\'excitation modérée', scores: { paris1889: 2, florence1504: 2, cretace: 1 } },
      { value: 'high', label: 'Élevé — J\'adore l\'adrénaline', scores: { paris1889: 0, florence1504: 1, cretace: 3 } },
      { value: 'extreme', label: 'Extrême — Danger = excitation', scores: { paris1889: 0, florence1504: 0, cretace: 3 } },
    ],
  },
];

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export const quickQuestions = [
  'Quelles sont les destinations ?',
  'Quel est le prix de Paris 1889 ?',
  'C\'est dangereux le Crétacé ?',
  'Comment réserver ?',
  'Quelle est la sécurité temporelle ?',
];
