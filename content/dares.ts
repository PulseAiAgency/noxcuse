/**
 * Dares ("gages") attached to SKIP cards, drawn by the Canap' when the week closes.
 *
 * Rules for every dare:
 * - harmless, free, doable in under 5 minutes or at the next session;
 * - never about the body, weight or looks, never humiliating, never risky (no "100 burpees");
 * - gender-neutral: no masculine/feminine agreement on the player (infinitive form);
 * - shown as « Gage : <text> », so the text starts with a verb in the infinitive.
 *
 * Ids are stored in `skip_cards.dare_id`: never rename or reuse an id, only add new ones.
 * After any change run `npm run sync:shared` so the Edge Function draws from the same bank.
 */
export type Dare = { id: string; text: string };

export const DARES: readonly Dare[] = [
  { id: 'musique', text: 'Choisir la musique de la prochaine séance… et la mettre à fond.' },
  {
    id: 'vocal-canap',
    text: 'Envoyer un vocal « J’ai choisi le canap’ » dans le chat de la team.',
  },
  { id: 'photo-profil', text: 'Mettre la carte SKIP en photo de profil pendant 24 h.' },
  { id: 'premier-arrive', text: 'Être la première personne à la salle à la prochaine séance.' },
  { id: 'shakers', text: 'Préparer les shakers de la team à la prochaine séance.' },
  { id: 'compliments', text: 'Écrire un compliment à chaque pote de la team dans le chat.' },
  {
    id: 'tshirt',
    text: 'Faire la prochaine séance avec le t-shirt le plus improbable de ton placard.',
  },
  {
    id: 'excuse-officielle',
    text: 'Écrire ton excuse officielle dans le chat, en 3 lignes minimum.',
  },
  {
    id: 'programme',
    text: 'Laisser la team choisir l’exercice d’échauffement de ta prochaine séance.',
  },
  { id: 'story', text: 'Partager ta carte SKIP en story. Assume.' },
  { id: 'emoji-canap', text: 'Finir tous tes messages par 🛋️ jusqu’à ta prochaine séance.' },
  { id: 'chanson', text: 'Envoyer dans le chat la chanson qui te motive le plus. La team juge.' },
  { id: 'plan', text: 'Annoncer tes jours de salle de la semaine dans le chat, ce soir.' },
  { id: 'surnom', text: 'Laisser la team te donner un surnom jusqu’à dimanche.' },
  { id: 'meme', text: 'Envoyer dans le chat le meme qui résume ta semaine.' },
  { id: 'rangement', text: 'Ranger les disques de toute la team à la prochaine séance.' },
  { id: 'reveil', text: 'Envoyer « Debout, on y va » à la team demain avant 8 h.' },
  { id: 'excuse-note', text: 'Laisser la team noter ton excuse sur 10 dans le chat.' },
  { id: 'eau', text: 'Remplir les gourdes de la team à la prochaine séance.' },
  { id: 'selfie-salle', text: 'Envoyer un selfie devant la salle à ta prochaine séance.' },
  { id: 'debrief', text: 'Raconter dans le chat ce que tu as fait à la place de la salle.' },
  { id: 'playlist', text: 'Ajouter 3 sons à la playlist de la team (ou en créer une).' },
  {
    id: 'citation',
    text: 'Envoyer une citation de motivation dans le chat chaque matin jusqu’à ta prochaine séance.',
  },
  { id: 'relance', text: 'Relancer chaque pote de la team avant sa prochaine séance.' },
  {
    id: 'bonne-semaine',
    text: 'Souhaiter une bonne semaine à la team lundi matin, avec un vrai message.',
  },
  { id: 'gif', text: 'Envoyer le GIF qui représente le mieux le Canap’.' },
  { id: 'jour-choisi', text: 'Faire ta prochaine séance le jour que la team choisit.' },
  { id: 'echauffement-team', text: 'Mener l’échauffement de la team à la prochaine séance.' },
  { id: 'pas-d-excuse', text: 'Ne plus écrire le mot « demain » dans le chat jusqu’à dimanche.' },
  {
    id: 'vocal-promesse',
    text: 'Envoyer un vocal qui promet ta prochaine séance, avec le jour et l’heure.',
  },
  { id: 'photo-sac', text: 'Envoyer une photo de ton sac de sport prêt, ce soir.' },
  { id: 'question', text: 'Répondre à 3 questions de la team dans le chat. Interdit de mentir.' },
  { id: 'top-3', text: 'Envoyer ton top 3 des pires excuses de la semaine dans le chat.' },
  { id: 'coach', text: 'Proposer un exercice nouveau à la team pour la prochaine séance.' },
  { id: 'merci', text: 'Écrire « Merci de me supporter » à la team. Avec le cœur.' },
  {
    id: 'chrono',
    text: 'Envoyer dans le chat l’heure exacte de ta prochaine séance, et t’y tenir.',
  },
  { id: 'reaction', text: 'Réagir 🔥 à chaque séance de la team jusqu’à dimanche.' },
  { id: 'bilan', text: 'Écrire le bilan de la semaine de la team dans le chat dimanche soir.' },
  { id: 'defi-pote', text: 'Choisir un pote de la team et lui lancer un défi pour la semaine.' },
  {
    id: 'canap-adieu',
    text: 'Envoyer une lettre d’adieu au Canap’ dans le chat. 3 phrases minimum.',
  },
];

/** The text of a dare, or null when the id is unknown (older app, removed dare). */
export function dareText(id: string | null | undefined): string | null {
  if (!id) return null;
  return DARES.find((d) => d.id === id)?.text ?? null;
}
