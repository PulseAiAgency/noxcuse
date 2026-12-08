# Plan de décollage NOXCUSE (décembre 2026 → février 2027)

> Une phrase partout : **l'app pour ne plus lâcher la salle : si tu sèches, tes potes le savent.**
> Vocabulaire et textes prêts : `MESSAGE.md`. Vidéos déjà faites : `STRATEGIE.md`.

---

## 1. Le diagnostic, sans filtre

| Chiffre (fin novembre) | Ce que ça veut dire |
|---|---|
| 48 impressions App Store, 14 vues de la page, 1 téléchargement | **Personne ne voit l'app.** Le problème n'est pas encore la conversion : c'est la portée. |
| 1 seul compte sur le serveur | L'app n'a jamais tourné avec une vraie team. On ne sait pas si les gens restent. |
| ~30 vidéos produites, ≈ 0,5 % de j'aime | On a **trop produit et pas assez diffusé / testé**. Les vidéos « animées » font pub. |
| Aucune mesure dans l'app (pas de PostHog) | On pilote à l'aveugle : impossible de savoir où les gens décrochent. |

**Conclusion** : arrêter de fabriquer du contenu dans le vide. Les 8 prochaines semaines servent à
1) faire tourner l'app avec de **vraies teams** (le produit est viral par nature : 1 joueur = 2 à 4 installs),
2) publier **tous les jours** dans 2-3 formats qui se répètent,
3) tout miser sur **le 1er janvier**.

---

## 2. Le moment à ne pas rater : janvier

Janvier est le pic de l'année pour la salle : inscriptions, résolutions, puis abandon massif mi-février.
NOXCUSE répond exactement à ce problème (« je vais lâcher dans 3 semaines »). Tout le plan converge vers
un **« Défi de janvier : 4 semaines sans sécher, avec tes potes »** lancé le **1er janvier**.

- Pitch : « T'as pris un abonnement pour janvier ? Mets 2 potes dans le coup. Celui qui sèche, tout le monde le sait. »
- Les vidéos du 26 décembre au 5 janvier parlent **toutes** de ça (voir §5).
- Dans l'app : la carte d'offre / la notif « Nouveautés et offres » peut annoncer le défi (`select app_private.send_offer(...)`), mais elle est désactivée par défaut : ne pas compter dessus.
- Mi-janvier (« le mur des 3 semaines ») : 2e vague de vidéos « Semaine 3. C'est là que tout le monde lâche. Pas ta team. »

---

## 3. Priorité n°1 : 15 vraies teams avant le 1er janvier (à la main)

Les premiers utilisateurs ne viennent pas d'une vidéo : ils viennent de toi. C'est le travail le plus rentable.

1. **Ton cercle** : écris personnellement à 30 personnes qui vont (ou veulent aller) à la salle. Pas un message groupé.
   « Je lance une app pour ne plus lâcher la salle. Tu me fais une team avec 1 ou 2 potes ? Je t'offre l'année. »
   → un **code offert** (1 an) au créateur de la team ; ses potes sont couverts gratuitement (jusqu'à 4 joueurs).
2. **Ta salle** : demande au gérant si tu peux afficher une affiche A4 avec QR code (fichier à faire : affiche « Ton abonnement de janvier, tu le rentabilises ? »). Les petites salles indépendantes disent souvent oui, surtout si tu offres 10 codes à leurs coachs.
3. **Suivi** : chaque dimanche soir, regarde les teams (SQL ci-dessous) et demande un retour à 3 joueurs : « Qu'est-ce qui t'a fait chier cette semaine ? ».

```sql
-- Teams actives, joueurs et séances de la semaine
select t.name, count(distinct m.user_id) joueurs,
       count(s.id) filter (where s.validated_at > now() - interval '7 days') seances_7j
from teams t join team_members m on m.team_id = t.id
left join sessions s on s.user_id = m.user_id
group by t.name order by seances_7j desc;
```

Objectif : **15 teams, 40 joueurs, 60 % encore actifs en semaine 3.** Si la rétention est mauvaise, corriger l'app avant de dépenser 1 € en pub.

---

## 4. Le compte du Canap' (TikTok + Reels) : la machine quotidienne

Ce qui marche pour les petites apps en 2026 : **des comptes sans visage qui publient tous les jours** les mêmes 2-3 formats, avec un vrai crochet sur la première image. TikTok montre d'abord chaque vidéo aux abonnés puis à un petit groupe test : la régularité compte plus que la perfection.

**Règles**
- 1 publication par jour minimum (2 si possible), même heure (18 h–20 h, quand on hésite à aller à la salle).
- Les 14 premiers jours d'un compte neuf : zéro promo, juste du contenu drôle.
- Le texte à l'écran et la légende contiennent les mots que les gens **cherchent** sur TikTok : « motivation salle de sport », « reprendre la muscu », « aller à la salle seul », « excuses pour pas aller à la salle ». TikTok est un moteur de recherche.
- Pas de lien vers l'app dans 4 publications sur 5. La 5e : « le lien est en bio ».
- Garder les zones vides (haut 380 px, bas 380 px, droite 150 px).

**Les 3 formats à répéter (et seulement eux pendant 4 semaines)**
1. **Carrousel « Les excuses »** (photos/slides, pas de vidéo animée) : « Les 7 excuses pour pas aller à la salle, classées par le Canap' ». Slide 1 = le crochet, dernière slide = « Ta team, elle, les connaît toutes. »
2. **POV chat** (format qui a le mieux marché) : « POV : ton canapé a ton numéro 😭 », « POV : ta team voit que t'as séché », « POV : t'as dit "demain" pour la 4e fois ».
3. **Le Canap' répond aux commentaires** : « Commente ta pire excuse » → réponse en vidéo du Canap' + 1 mois offert aux 3 meilleures (en message privé, jamais un code en public). C'est le format qui crée de l'interaction, donc de la portée.

**Mesure** (chaque lundi, 10 minutes) : vues moyennes, % de vues > 3 s, visites du profil, clics sur le lien. Garder le format gagnant, couper celui qui est 2× sous la moyenne.

---

## 5. Calendrier des 4 prochaines semaines

| Période | Contenu | Action produit / store |
|---|---|---|
| 8 → 14 déc. | Carrousels « excuses » + POV chat, tous les jours. Recrutement des 15 teams. | Build **1.0.2** (gages, note App Store, chat solo). Textes et captures v3 collés dans App Store Connect. |
| 15 → 24 déc. | « Le Canap' répond aux excuses » (commentaires). Teaser « Le 1er janvier, le Canap' perd. » | PostHog branché (clé à fournir) → savoir où les gens décrochent. |
| 26 → 31 déc. | Série « Les résolutions qui durent 3 semaines » + « Fais ta team avant le 1er ». | Apple Search Ads sur la marque (§7). |
| 1 → 7 janv. | **Défi de janvier.** 2 posts/jour. Relayer les cartes SKIP / gages partagés (avec accord). | Campagne « send_offer » si des joueurs ont activé les offres. |
| 12 → 25 janv. | « Semaine 3, le mur » : témoignages de vraies teams (captures du chat, sans visage). | Bilan : rétention S3, coût par install, revenu par install. |

---

## 6. Micro-influenceurs : petit, local, mesurable

- Cible : comptes muscu / salle **francophones de 2 000 à 30 000 abonnés** avec un vrai taux d'engagement (≥ 5 %), pas les gros comptes.
- Prix du marché : environ 200 à 800 € la vidéo pour 10-100 k abonnés ; en dessous, beaucoup acceptent un échange (1 an offert pour eux et leurs potes) + un code perso.
- Format demandé : « J'ai mis mes 2 potes dans une team, voilà ce qui se passe quand on sèche » (vrai usage, 7 jours de test).
- **Obligatoire en France (loi du 9 juin 2023)** : contrat écrit, mention « Collaboration commerciale » visible sur la vidéo.
- Budget de départ : 3 créateurs × 0 à 300 €, puis on recommence seulement avec celui qui a ramené des installs (code perso = mesure).

---

## 7. App Store : convertir les rares visiteurs

1. **Textes v3** (`MESSAGE.md`) et **captures v3** à mettre en ligne maintenant : la 1re capture doit dire à quoi sert l'app en 1 seconde.
2. **Les notes** : une app sans note convertit mal. La 1.0.2 demande une note après la **3e séance validée** (moment de fierté, une fois tous les 120 jours max, Apple limite à 3 par an). Demande aussi aux 15 premières teams de laisser un avis honnête.
3. **Apple Search Ads** (dès que la rétention S3 est correcte) : campagne **marque** « noxcuse » à 1-3 €/jour (une app concurrente achète ton nom !) + une campagne de 5 à 10 mots-clés exacts de niche (« motivation salle de sport », « défi musculation amis »), France seulement. Jamais de gros mots comme « musculation » : trop chers. Couper chaque semaine les mots qui ne ramènent rien.
4. **Événement App Store** (« Défi de janvier ») : App Store Connect → Événements in-app, à créer pour le 1er janvier ; ça donne une carte en plus dans la recherche et l'onglet Aujourd'hui.

---

## 8. Communautés (gratuit, mais avec tact)

- Forum « Musculation » de jeuxvideo.com, r/musculation, Discords muscu : ne pas spammer. Poster une fois en tant que développeur : « J'ai codé une app parce que je lâchais la salle tous les janvier, vos avis ? » et **répondre à tout**.
- Product Hunt / Indie Hackers : peu d'utilisateurs français, utile seulement pour un lien et des retours.

---

## 9. Ce que le produit doit faire pour le marketing (prochains builds)

| Idée | Pourquoi |
|---|---|
| ✅ Gage sur la carte SKIP (fait, 1.0.2) | Crée une histoire à raconter dans le chat et en story. |
| ✅ Demande de note après la 3e séance (fait, 1.0.2) | Les notes font monter la conversion de la fiche. |
| Bouton « Spot » → « Relancer », notif « X te relance » | Le vocabulaire « spot » n'est compris de personne. |
| Image partageable du **bilan du dimanche** (story) | Chaque team qui tient devient une pub gratuite. |
| PostHog : entonnoir accroche → team créée → paiement → 1re séance → semaine 3 | Sans ça, impossible de savoir quoi corriger. |
| Invitation : « 1 abonnement = 4 potes, soit 15 €/an chacun » mis en avant | C'est l'argument prix le plus fort de l'app. |

---

## 10. Les 5 chiffres à suivre chaque lundi

1. Vues TikTok/Reels de la semaine et meilleur format.
2. Visites de la fiche App Store → téléchargements (App Store Connect → Analytics).
3. Teams créées et joueurs par team (cible ≥ 2,5).
4. Joueurs encore actifs en semaine 3 (cible ≥ 60 %).
5. Essais → abonnés payants (RevenueCat) et revenu par téléchargement.

**Règle d'or** : tant que le point 4 n'est pas bon, on ne paie pas de pub. Quand il l'est, chaque euro de pub ramène 2 à 4 joueurs grâce aux teams.

---

Sources principales (décembre 2026) : guides ASO AppTweak et Appfigures, guides Apple Search Ads pour petits budgets (AppSprint, Sonar), analyses des boucles virales (Andrew Chen, Lenny's Newsletter sur Duolingo), tarifs influenceurs 2026 (Influencer Marketing Hub, Influee, Kolsquare), retours de développeurs sur les carrousels TikTok. Ce sont surtout des sources de praticiens : les chiffres sont des ordres de grandeur, pas des garanties.
