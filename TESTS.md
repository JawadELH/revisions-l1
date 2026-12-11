# V11.0 RC1 — Rapport des tests réellement exécutés

Base : archive V10.0 RC1. La V11 ajoute trois fichiers (`learning-engine11.js`, `learning11.js`, `learning11.css`), actualise les références et le cache de la PWA ainsi que les documents de livraison. Les 74 fichiers sont présents. Les contrôles sont exécutés sur copie locale, jamais sur le projet Firebase de production.

## Résultats nouveaux

| Contrôle | Résultat et périmètre |
|---|---|
| Node, syntaxe de tous les scripts d’application | Réussi |
| Node, moteur V11 | Durées, unicité des concepts, sélection multi-modules, diversité des formats, délai 7/30 jours, aide après deux erreurs, rappel sans indices après deux réussites, calcul des mesures : réussi |
| Chromium, guide et premier module | Sélection d’un sujet et ajout explicite de la culture générale depuis le catalogue simulé, première activité ouverte : réussi |
| Chromium, reprise | Correction affichée, pause, changement de compte, retour au compte, reprise de la correction sans nouvel événement : réussi, IndexedDB simulé |
| Chromium, séance express | Une activité, préférence 20 min conservée : réussi |
| Chromium, formats | Quiz, associations, rappel actif, auto-explication réellement parcourus ; mélange de réponses objectives et d’auto-évaluation : réussi |
| Chromium, tests différés | Deux anciennes réponses injectées à J−8 et J−31 ; tests objectifs et compteurs séparés : réussi (dates simulées) |
| Chromium, missions | Ouverture d’une mission d’un chapitre et lancement : réussi |
| Chromium, dimensions | 320, 390 et 1280 pixels sans débordement ; aucun événement pageerror dans la suite réussie |
| Ressources, intégrité | Tous les fichiers référencés par HTML et service worker existent. Les 71 fichiers V10 sont conservés ; catalogue, banques originales, données de jeu, contenu éditorial, cloud.js, règles Firestore et configuration Firebase identiques octet pour octet |

## Non-régression V10 rejouée

- Chromium `regression.py` : import des 15 modules, véritable décompression ZIP, doublons, corbeille/restauration, isolation simulée des comptes, historique local ancien conservé, notes et favoris, édition non destructive, affichage, anciens flashcards, droit (74 questions, 40 min, sans retour) et macroéconomie (30 min). Aucun événement pageerror constaté.
- Chromium `test10.py` : préférence d’accueil V10, positionnement 10 questions, signalement, demande d’effacement (sans suppression), file d’administration, isolation simulée, jeu local à 3 joueurs, 5 manches et revanche ; réussi avec stockage simulé.
- Node `test-engine10.cjs` : banque de 100 nouvelles questions V10, 13 catégories × 3 longueurs, packs déterministes, conservation des packs anciens et normalisation d’équipes ; réussi.
- Node `test-cloud10.cjs` : lecture complète puis différentielle, note privée, conflit de carte, document illisible bloquant les écritures, panne réseau, suspension sur quota et réactivation manuelle ; réussi avec API simulée.
- Node `test-room10.cjs` : salon à 3 joueurs, transfert volontaire, cinq manches, verrouillage des réponses, revanche et réadhésion ; réussi avec transactions simulées. Ne teste pas les règles Firestore.

## Limites / non exécuté

- Navigation vers une origine locale et vers une origine HTTPS interceptée bloquée par Chromium (`ERR_BLOCKED_BY_ADMINISTRATOR`) : IndexedDB natif, service worker, installation PWA et Safari/iPhone non validés. Reprise et isolation vérifiées avec stockage simulé et non après fermeture d’une PWA native.
- Émulateur Firebase non exécuté, pas de test de règles en production ; règles V10 inchangées mais pas certifiées. Aucun compte réel, aucune écriture de production. Les sessions et préférences V11 sont locales ; les événements objectifs et les auto-évaluations utilisent les collections existantes, synchronisables selon les réglages. Le test d’écriture distante n’a pas utilisé de vrai Firebase.
- Les formats de rappel écrit (questions W) sont pris en charge par le code ; le nouveau parcours W n’a pas été parcouru dans cette suite Chromium, qui utilisait la culture générale. Les autres formats historiques, cas pratiques et laboratoires restent séparés. Le compagnon est une recommandation déterministe, non un chatbot ; les missions ne certifient pas un niveau. Le moteur ne remplace pas FSRS et les durées sont estimatives. L’aide après erreurs et le passage au rappel après réussites sont des heuristiques testées au niveau du moteur.
- Les intervalles J+7 et J+30 sont des délais depuis la dernière réponse objective mesurée, non un suivi longitudinal contrôlé. Pas d’efficacité pédagogique, de satisfaction, de temps moyen avant premier exercice ou de rétention réelle prouvés. Le temps avant premier exercice est un indicateur local, pauses incluses.
- Les bilans locaux de séances et préférences ne sont pas synchronisés ; pas de mesure externe. Les nouvelles séances de type mixte n’écrasent pas les examens et restent sur l’appareil. Les auto-évaluations ne comptent pas comme réponses objectives, ni comme XP de quiz.
- Les limites V10 restent : suppression définitive synchronisée et effacement complet du compte non automatisés ; règles et quota, FSRS, Excel, accessibilité complète, sécurité, validation éditoriale, RGPD, hébergement commercial, tests réels multijoueurs et charge restent à traiter. Les contenus ne sont pas relus par des experts.

## Reproduction

Utiliser le kit privé V11, `STUDIO_APP_DIR` pointant sur la V11, `OLD_APP_DIR` sur la V9.3 pour `test-engine10.cjs`, `STUDIO_CHROMIUM` sur Chromium. Exécuter `node test-engine11.cjs`, les trois scripts Node V10, puis `python test11.py`, `python regression.py`, `python test10.py`. Les scripts Python utilisent des données simulées et génèrent des captures. Les tests Firebase sont fournis, à exécuter uniquement dans le projet de démonstration.
