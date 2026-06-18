import { ChatMessage } from './data';

const responses: Record<string, string> = {
  bonjour: 'Bonjour ! Je suis Chronos, votre conseiller en voyage temporel. Prêt à explorer une autre époque ?',
  salut: 'Salut ! Je suis Chronos. Comment puis-je vous aider dans votre voyage temporel ?',
  destinations: 'Nous proposons trois destinations :\n\n**Paris 1889** — La Belle Époque et l\'Exposition Universelle.\n\n**Crétacé (-65 Ma)** — Dinosaures, forêts primaires, aventure absolue.\n\n**Florence 1504** — La Renaissance avec Michel-Ange et Léonard de Vinci.\n\nLaquelle vous attire ?',
  paris: 'Paris 1889 est la perle de notre catalogue ! Vous vivrez l\'inauguration de la Tour Eiffel, les grands boulevards et les soirées au Moulin Rouge. Culture, élégance et gastronomie. Prix : **12 500 €**.',
  eiffel: 'La Tour Eiffel sera inaugurée en 1889 lors de l\'Exposition Universelle. Dîner au sommet avec vue panoramique sur Paris — un moment unique dans l\'histoire !',
  'belle epoque': 'La Belle Époque (1871–1914) est une période d\'optimisme, d\'art nouveau et de progrès. Paris en est le cœur battant. Cafés, cabarets, expositions — une époque d\'une élégance rare.',
  cretace: 'Le Crétacé est notre aventure la plus extrême ! Il y a 65 millions d\'années, les dinosaures régnaient. Safari encadré, camping sauvage, forêts primaires. Réservé aux plus courageux ! Prix : **24 900 €**.',
  dinosaures: 'Dans le Crétacé, vous observerez tyrannosaures, tricératops et bien d\'autres dans leur habitat naturel. Nos guides experts assurent votre sécurité à chaque instant.',
  florence: 'Florence 1504 — le cœur de la Renaissance. Visitez l\'atelier de Michel-Ange l\'année du dévoilement du David, apprenez la fresque, dînez chez les Médicis. Un voyage pour les esprits cultivés. Prix : **14 800 €**.',
  renaissance: 'La Renaissance florentine est une période de génie humain absolu. Art, architecture, philosophie — tout s\'invente ici. Léonard de Vinci et Michel-Ange y travaillent simultanément.',
  prix: 'Nos tarifs :\n\n• **Paris 1889** : 12 500 €\n• **Crétacé (-65 Ma)** : 24 900 €\n• **Florence 1504** : 14 800 €\n\nInclut transport temporel, hébergement, repas et activités exclusives.',
  tarif: 'Nos voyages incluent tout : transport temporel, hébergement d\'époque, repas et activités. Paris : 12 500 € · Crétacé : 24 900 € · Florence : 14 800 €.',
  reserver: 'Pour réserver, rendez-vous dans la section **Réservation** du site. Remplissez le formulaire avec vos coordonnées, la destination, la date et le nombre de voyageurs. Notre équipe vous confirme sous 48h !',
  reservation: 'Le formulaire de pré-réservation est accessible via le menu "Réservation". Saisissez vos informations et nous vous recontactons sous 48 heures pour finaliser votre aventure temporelle.',
  securite: 'La sécurité temporelle est notre priorité absolue. Capsules chronologiques certifiées, guides experts, protocoles anti-paradoxes et assurance temporelle complète. Vous êtes entre de bonnes mains.',
  danger: 'Tous nos voyages sont sécurisés, même le Crétacé ! Nos capsules sont équipées de boucliers chronologiques. Les guides certifiés assurent votre protection. Cependant, le niveau d\'aventure varie selon la destination.',
  paradoxe: 'Les paradoxes temporels sont gérés par nos protocoles avancés. Chaque voyageur est briefé avant le départ et équipé d\'un dispositif de protection. Aucun incident recensé en 10 ans d\'activité.',
  activites: 'Chaque destination propose des expériences uniques :\n\n• **Paris 1889** : Tour Eiffel, Moulin Rouge, cours de cuisine\n• **Crétacé** : Safari dinos, rafting, camping sauvage\n• **Florence 1504** : Atelier Michel-Ange, fresque, Villa Médicis',
  conseil: 'Répondez à notre quiz personnalisé dans la section **Assistant IA** ! Chronos analysera vos préférences et vous recommandera la destination parfaite en 4 questions.',
  quiz: 'Notre quiz de recommandation se trouve dans la section "Assistant IA". En 4 questions, Chronos vous suggère la destination idéale selon vos goûts et votre niveau d\'aventure.',
  'qui es-tu': 'Je suis **Chronos**, l\'assistant virtuel de TimeTravel Agency. Passionné d\'histoire, spécialisé en voyages temporels. Je vous aide à choisir, préparer et réserver votre aventure dans le temps !',
  chronos: 'C\'est moi ! Chronos, gardien du temps et conseiller de TimeTravel Agency. À votre service pour toute question sur nos destinations et nos voyages.',
  merci: 'Je vous en prie ! Que le temps vous soit favorable. N\'hésitez pas si vous avez d\'autres questions.',
  'au revoir': 'Au revoir ! Que votre prochaine aventure vous emmène aux confins du temps. À bientôt !',
};

function normalize(text: string): string {
  return text.toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

export function getBotResponse(userText: string): string {
  const n = normalize(userText);
  if (!n || n.length < 2) return 'Je n\'ai pas bien compris. Posez-moi une question sur les destinations, les prix, la sécurité ou la réservation !';

  for (const [key, value] of Object.entries(responses)) {
    if (n.includes(normalize(key))) return value;
  }

  if (n.includes('danger') || n.includes('risque') || n.includes('peur') || n.includes('securite') || n.includes('proteg')) return responses['securite'];
  if (n.includes('euro') || n.includes('cout') || n.includes('combien') || n.includes('cher') || n.includes('budget')) return responses['prix'];
  if (n.includes('book') || n.includes('inscri') || n.includes('prei') || n.includes('prendr') || n.includes('achet')) return responses['reserver'];
  if (n.includes('paradox') || n.includes('chrono') || n.includes('temporel')) return responses['paradoxe'];
  if (n.includes('activ') || n.includes('fair') || n.includes('visit') || n.includes('voir') || n.includes('programme')) return responses['activites'];
  if (n.includes('destin') || n.includes('voyage') || n.includes('epoque') || n.includes('chois') || n.includes('trip')) return responses['destinations'];
  if (n.includes('recommand') || n.includes('conseil') || n.includes('sugger') || n.includes('ideal') || n.includes('quiz')) return responses['conseil'];
  if (n.includes('paris') || n.includes('eiffel') || n.includes('belle') || n.includes('moulin') || n.includes('1889')) return responses['paris'];
  if (n.includes('cretace') || n.includes('dino') || n.includes('prehist') || n.includes('sauvage') || n.includes('million')) return responses['cretace'];
  if (n.includes('florenc') || n.includes('renaiss') || n.includes('michel') || n.includes('leonard') || n.includes('1504') || n.includes('medici')) return responses['florence'];
  if (n.includes('merci') || n.includes('super') || n.includes('top') || n.includes('parfait') || n.includes('genial')) return responses['merci'];
  if (n.includes('bonjour') || n.includes('salut') || n.includes('hello') || n.includes('bonsoir')) return responses['bonjour'];

  return 'Je n\'ai pas bien compris votre question. Vous pouvez me demander :\n• Les destinations disponibles\n• Les prix et tarifs\n• Les activités proposées\n• La sécurité temporelle\n• Comment réserver\n\nOu testez notre quiz personnalisé dans la section **Assistant IA** !';
}

export function createBotMessage(text: string): ChatMessage {
  return { id: 'bot-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8), sender: 'bot', text, timestamp: new Date() };
}

export function createUserMessage(text: string): ChatMessage {
  return { id: 'usr-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8), sender: 'user', text, timestamp: new Date() };
}
