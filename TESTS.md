# Révisions Studio 6.6 — rapport de recette

## Contrôles effectués pour cette livraison
- Node.js : analyse syntaxique de tous les scripts (cloud.js en module ES).
- Intégrité : data.js, droit-module.json, macro-module.json, firestore.rules et firebase-config.js identiques octet pour octet à la 6.5. Règles Firestore également identiques à Firestore_6_4.rules.
- Contrôle statique : les 23 entrées du service worker existent dans le projet (dont la racine). Version des scripts et du cache mise à jour.
- Chromium / Playwright avec authentification, stockage local et services Firebase simulés : verrouillage avant connexion, import des banques d'origine sans doublon, planning multi-modules, séance de flashcards et fin animée, création manuelle QCU, partage par nom de groupe, affichage de groupe et paramètres repliés, défi et publication volontaire du score, affichage mobile à 390 px sans débordement horizontal constaté sur l'accueil. Aucune erreur JS lors des parcours testés.
- Deux pages Chromium indépendantes, comptes simulés propriétaire et membre : création de défi par le propriétaire, transmission des événements de snapshot simulés (cache puis serveur), apparition du badge et de l'annonce sans actualisation, accès au défi depuis la cloche, disparition du badge après consultation, soumission volontaire du score puis mise à jour du classement du propriétaire sans rechargement. Arrêt des abonnements lors du passage en arrière-plan, reprise au retour et arrêt à la déconnexion. Aucune erreur JS lors de ce scénario.

## Limites de validation
- Les scénarios navigateur utilisent les scripts de l'application assemblés localement ; les événements Firestore sont simulés, pas produits par un véritable serveur. Les règles n'ont pas été exécutées dans un émulateur Firebase. La tentative de test du service worker sur un serveur HTTP local a été bloquée par la politique de navigation de l'environnement (ERR_BLOCKED_BY_ADMINISTRATOR). Aucun test réel Safari/iOS, Firebase, service worker ou déploiement GitHub Pages n'est affirmé.
- Les notifications sont internes, lorsque l'application est au premier plan. La cloche suit au plus 8 groupes, les autres défis restent consultables en direct depuis leur écran. Le statut lu est local au compte/appareil. L'ouverture de l'application reçoit de nouveau les listes ; pas de push en arrière-plan ou application fermée.
- Aucun Cloud Functions, Blaze, FCM ni stockage payant requis. Les abonnements Firestore consomment les quotas Spark, ainsi que les lectures de contrôle des règles. Les scores restent déclaratifs et non certifiés.
- Les limitations déjà documentées pour les certifications, FSRS, Excel et la synchronisation réelle des versions précédentes demeurent ; cette livraison vise l'ergonomie et la collaboration en direct, pas une validation complète de la plateforme en production.

## Recette sur le projet existant (à exécuter avant diffusion large)
1. Sauvegarder les historiques sur chaque appareil et conserver une copie du dépôt. Vérifier Spark et les règles Firestore 6.4.
2. Importer à la racine du dépôt les fichiers du ZIP, commit, contrôler le déploiement Pages et la version 6.6. Tester une connexion avec chaque compte.
3. Deux comptes distincts : propriétaire et membre du même groupe. Laisser le membre sur l'accueil, créer un défi chez le propriétaire ; la cloche du membre doit afficher le nouveau défi sans recharger. Ouvrir le défi et vérifier que le QCM est disponible.
4. Publier volontairement un score chez le membre, laisser ouvert le classement chez le propriétaire ; vérifier la mise à jour sans recharger. Tester le retrait du score.
5. Tester retour d'arrière-plan, déconnexion/reconnexion, refus d'accès à un compte non membre, Safari iPhone et cache PWA. Vérifier la consommation dans Firestore > Utilisation. Si problème, revenir au commit précédent (les règles et les données restent inchangées).
