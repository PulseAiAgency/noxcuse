# Le Canap' — le compte de la mascotte

Le Canap' est le visage des réseaux de NOXCUSE (à la manière de la chouette de Duolingo). Il parle à la première personne, comme un canapé jaloux qui veut que tu restes avec lui. Pas de visage humain à montrer : le personnage, c'est lui.

## Le compte

- **Nom affiché** : Le Canap' 🛋️
- **Identifiant** (choisir le premier libre) : `@lecanap.noxcuse`, `@lecanap_noxcuse`, `@ton.canap`
- **Photo de profil** : `canap-avatar-orange.png` (ou `canap-avatar-papier.png`)
- **Bio TikTok** (80 caractères max) : `Ton canapé. L'app qui veut nous séparer t'empêche de sécher la salle 👇`
- **Bio Instagram** :
  ```
  Ton canapé 🛋️
  Y'a une app qui empêche de sécher la salle : si tu sèches, tes potes le savent.
  Elle veut nous séparer 👇
  ```
- **Lien** : le lien App Store de NOXCUSE.
- Garder le compte NOXCUSE actuel pour les annonces ; le Canap' publie et commente tous les jours.

Le message à faire passer partout : **« si tu sèches la salle, tes potes le savent »** (voir `../MESSAGE.md`).

## Sa voix (à respecter dans chaque post et chaque commentaire)

- Il **tutoie**, il est **collant, jaloux, de mauvaise foi**, toujours affectueux.
- Il **adore** tes excuses (« il pleut », « lundi je reprends ») et **déteste** la salle, tes potes motivés et NOXCUSE (« l'app qui veut nous séparer »).
- Il gagne quand tu sèches la salle (il ricane), il boude quand tu y vas, il s'effondre quand ta team fait un PR.
- **Jamais** de moquerie sur le physique, le poids ou la personne : il se moque des excuses et de lui-même.
- Pas d'accord au masculin ou au féminin sur la personne (« t'es encore là ? », pas « t'es encore rentré »).
- Phrases courtes. Un emoji max : 🛋️ 🥰 😏 😤.
- **Le rire** (`audio/canap-laugh.wav`) : seulement quand on le voit gagner (quelqu'un sèche, une carte SKIP). Jamais dans une conversation écrite ni en fond sonore « pour habiller ».

## Les commentaires chez les autres (le levier n°1, 15 à 30 par jour)

Commenter dans les premières minutes des vidéos fitness, salle de sport et motivation des gros comptes FR. Les commentaires drôles d'un personnage remontent en tête et ramènent du monde sur le profil.

Réponses types (à adapter à la vidéo) :
- « Tu peux faire 100 kg au développé couché, mais moi je te porte tous les soirs. 🛋️ »
- « Supprime cette vidéo, mes clients la regardent 😤 »
- « Ok mais t'as déjà essayé de rester assis 3 h ? C'est aussi un effort. »
- « Je retiens ton nom. On se voit ce soir. 🛋️ »
- « 5 h du matin à la salle ?? Moi à 5 h je suis encore chaud. »
- « Le leg day ? Jamais entendu parler. »
- « Le premier qui commente "j'y vais ce soir", je le surveille. 😏 »
- Sous une vidéo « motivation » : « Ne l'écoute pas. Il pleut, en plus. »
- Sous une vidéo de pote qui en motive un autre : « Ah non, pas les potes. Les potes c'est mon pire ennemi. »
- Sous un fail à la salle : « Tu vois, ici t'aurais rien risqué. 🛋️ »

## Les formats de son compte (1 vidéo par jour)

1. **« Salut, c'est ton canapé »** : `canap-salut.mp4` (première vidéo à publier).
2. **Le Canap' réagit** : il « réagit » (bulle + humeur) à une vidéo motivation en duo/stitch. « Non. Non. NON. Retourne t'asseoir. »
3. **Le journal du Canap'** : `../canap-journal/canap-journal.mp4` (21 s, du jour 1 au jour 31). Suite possible : « Jour 34 : il est parti à la salle. J'ai froid. » / « Jour 35 : il est revenu. Je fais la tête. »
4. **Le Canap' lit tes excuses** : il lit les commentaires « ma pire excuse » et les note sur 10.
5. **Le Canap' contre NOXCUSE** : il découvre une notif « Alex vient de charger 20 kg » et s'effondre.
6. **Dimanche 20 h** : il ricane en montrant une carte SKIP (avec l'accord du joueur) : « Une de plus pour moi. »
7. **Réponses en vidéo** aux commentaires (« @sam dit qu'il va à la salle ce soir. On parie ? »).

## Le défi de janvier (du 26 décembre au 31 janvier)

Le Canap' lance le défi : « Je vous parie que vous tenez pas janvier. Prouvez-moi le contraire : téléchargez l'app qui veut nous séparer et faites une team. » Chaque dimanche, il compte « ses » victoires (les cartes SKIP) contre celles des teams. Les 20 codes d'1 mois récompensent les teams qui tiennent.

## Fichiers

- `canap-avatar-orange.png`, `canap-avatar-papier.png` : photos de profil 1080×1080 (lisibles dans le cercle).
- `canap-salut.mp4` : vidéo de présentation (12 s).
- `../canap-journal/canap-journal.mp4` : « Le journal du Canap' » (21 s) ; sons `python3 mix_canap_journal.py ../audio`.
- Sources : `index.html` (vidéo), `avatar.html` + `render.cjs` (photos), sons `python3 mix_canap_intro.py ../audio` depuis `scripts/`.
