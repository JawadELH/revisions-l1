# Révisions Studio — contrôles réalisés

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

## Correctif 6.4.1
- Régression reproduite avec un document Firestore simulé sans champ id : group() retournait undefined pour l’identifiant.
- Après correction : lecture/écriture planning, création/liste des défis, lecture/écriture du score et refus des identifiants invalides passent dans le test de l’adaptateur cloud réel avec API simulée.
- Syntaxe de tous les scripts vérifiée. Règles Firestore et banque de questions strictement inchangées. Aucun test réseau réel.

## Version 6.5 — contrôles exécutés
- Syntaxe Node.js de tous les fichiers JS. Règles Firestore 6.4 et données inchangées.
- Chromium / Playwright avec stockage et authentification simulés : écran de connexion obligatoire, réimport des deux banques originales, planning de deux modules, lancement et fin d’une séance de cartes, barre de progression et écran de réussite, étapes facultatives de l’accueil.
- Création manuelle d’un module QCU, validation et enregistrement local ; bibliothèque simplifiée.
- Adaptateur communautaire simulé : choix du groupe par nom pour une publication, lien de partage, affichage simplifié de groupe et gestion des membres repliée.
- Planning de groupe à deux modules, lancement d’un défi simulé et soumission volontaire du score.
- Affichage à 390 px : pas de débordement horizontal constaté sur l’accueil. Aucune erreur JavaScript pendant ces parcours.
- Les opérations Firestore réelles, les règles dans un émulateur, Safari iPhone, le chargement externe de FSRS et Excel et le déploiement restent à vérifier. La création manuelle couvre les QCU ; les autres types restent disponibles via import.
