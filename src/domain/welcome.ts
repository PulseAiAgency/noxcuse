/** Content of the welcome pages shown before the first onboarding question. Pure data. */
import type { BarPlayer } from './bar';

export type WelcomeSlide = {
  key: 'hero' | 'team' | 'plate' | 'skip';
  eyebrow: string;
  title: string;
  body: string;
};

export const WELCOME_SLIDES: readonly WelcomeSlide[] = [
  {
    key: 'hero',
    eyebrow: 'Bienvenue dans',
    title: 'NOXCUSE.',
    body: 'L’app pour ne plus lâcher la salle.',
  },
  {
    key: 'team',
    eyebrow: 'Avec tes potes',
    title: 'UN OBJECTIF PAR SEMAINE.',
    body: 'Tu choisis 2 à 5 séances par semaine, et ta team voit qui tient parole. Seul, on lâche. Ensemble, on y va.',
  },
  {
    key: 'plate',
    eyebrow: 'Rien à faire',
    title: 'L’APP VOIT QUAND T’ES À LA SALLE.',
    body: '40 minutes sur place et ta séance compte toute seule. Ta position reste sur ton téléphone : ta team voit juste « fait » ou « pas encore ».',
  },
  {
    key: 'skip',
    eyebrow: 'Dimanche 20 h',
    title: 'TU SÈCHES ? TES POTES LE SAVENT.',
    body: "Objectif raté : toute la team reçoit ta carte SKIP signée le Canap'. Tes potes peuvent te relancer avant. À toi de voir.",
  },
];

/** Sample team for the animations (never sent anywhere). */
export const WELCOME_DEMO_TEAM: { name: string; players: BarPlayer[] } = {
  name: 'Les Déchaînés',
  players: [
    {
      id: 'alex',
      pseudo: 'Alex',
      color: '#B9BBC0',
      isMe: false,
      goal: 3,
      done: 2,
      status: 'done',
      joker: false,
    },
    {
      id: 'sam',
      pseudo: 'Sam',
      color: '#7C7E84',
      isMe: false,
      goal: 3,
      done: 1,
      status: 'not_yet',
      joker: false,
    },
    {
      id: 'me',
      pseudo: 'Toi',
      color: '#F5F5F0',
      isMe: true,
      goal: 3,
      done: 2,
      status: 'done',
      joker: false,
    },
  ],
};
