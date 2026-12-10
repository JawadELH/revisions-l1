# Révisions Studio 6.4 — contrôles réalisés

## Exécutés
- Syntaxe Node.js des scripts JavaScript (cloud.js analysé en tant que module).
- Extraction des deux JSON depuis data.js : 137 + 119 questions ; contenu inchangé, identifiants préfixés pour l'import.
- Chromium / Playwright, application HTML reconstituée à partir des sources, stockage local simulé et authentification simulée (pas de Firebase réseau).
- Verrouillage de l'interface tant que le compte n'est pas connecté.
- Import de droit puis macro, activation séparée des banques originales, pas de nouvelle copie locale.
- Planning multi-modules, budget de 15 minutes, date cible et prévision 7 jours, lancement d'une séance de flashcards.
- Groupe simulé avec deux modules : création du planning personnel, réutilisation des modules identiques.
- Défi simulé : lecture du classement, démarrage du QCM de 3 questions, fin du QCM, publication volontaire du score.
- Affichage Chromium 1280 px et 390 px : pas de débordement horizontal constaté sur l'accueil, aucune erreur JavaScript pendant ces parcours.

## Non vérifiés / recette requise
- Règles Firestore 6.4 : nouvelles collections de planning/défis non testées dans un émulateur ni sur le projet réel. Tester une écriture propriétaire et refus membre, lecture refusée à un non-membre, score sur son propre UID et refus d'écriture sur autre UID, score hors limites et défi expiré. Vérifier également tous les anciens accès.
- Authentification réelle et synchronisation concurrente, déploiement GitHub Pages, Safari iPhone, service worker réel, liens ICS importés dans les calendriers, chargement réseau FSRS et Excel.
- Création d'un défi et publication de plusieurs modules : syntaxe vérifiée, mais écritures réseau non testées.
- Le score d'un défi est déclaratif : pas de validation des réponses côté serveur ni de dispositif anti-triche. Retrait du score autorisé. L'animation et le classement sont facultatifs à utiliser et ne sont pas destinés à des examens réels.
- La charge quotidienne et les prévisions sont des estimations, pas des garanties de mémorisation. Pas de notifications push ni de duel temps réel.
