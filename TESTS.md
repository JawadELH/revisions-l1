# Révisions Studio 7.0 — recette de livraison

## Tests effectués pour cette version
- Analyse syntaxique Node.js de tous les scripts, y compris cloud.js en mode module.
- Contrôle des ressources précachées : toutes les entrées du service worker sont présentes, versions et nom du cache actualisés.
- Identité octet pour octet avec la 6.6 : data.js, droit-module.json, macro-module.json, firestore.rules, firebase-config.js, cloud.js et realtime.js. Les 256 questions d’origine, les identifiants historiques et les règles de sécurité sont conservés.
- Chromium / Playwright, avec authentification, stockage local et API Firebase simulés : verrouillage avant connexion ; import des modules originaux sans doublon ; création manuelle ; recherche locale ; ouverture de la boîte de dialogue Ajouter ; accès direct au quiz court (10 questions, ou moins si le module est petit) ; pause et reprise ; examen de droit (74 questions, 40 min / tiers temps 54 min, sans bouton précédent) ; macroéconomie 30 min ; planning multi-modules ; flashcards et résultat ; création et publication volontaire d’un score de défi ; partage par groupe ; paramètres repliés ; aucun débordement horizontal constaté sur l’accueil à 390 et 320 px ; aucune erreur JavaScript dans les parcours concluants.
- Deux pages Chromium indépendantes : création et transmission simulée d’un défi, événement cache/serveur, badge de notification, ouverture du défi, publication volontaire d’un score et actualisation du classement sans rechargement. Interruption et reprise des abonnements selon la visibilité, arrêt à la déconnexion. Tests simulés, pas un serveur Firebase réel.

## Limites de validation
- Les tests navigateur ont assemblé les scripts localement. Pas de test Firebase réel, pas de test des règles dans un émulateur, pas de test Safari/iOS, pas de validation du service worker en conditions HTTP réelles. Excel et FSRS ne sont pas revalidés dans cette livraison. Le déploiement GitHub n’a pas été réalisé par l’assistant.
- Les règles, le modèle de données et la synchronisation sont inchangés. Le code de synchronisation reste distinct de la collaboration en direct, et doit être testé avec deux appareils physiques. Les abonnements de défis sont limités à 8 groupes dans la cloche ; pas de push lorsque l’application est fermée. Les scores sont déclaratifs. Justificatifs désactivés ; pas de paiement ni abonnement.
- Spark sans facturation ; quotas et disponibilité à surveiller. Ce paquet améliore l’expérience du pilote et ne constitue pas une garantie de sécurité ni une autorisation de commercialisation. Pour vendre un SaaS, changer d’hébergement : GitHub Pages n’autorise pas cet usage. Voir LISEZ-MOI.txt.

## Recette sur le projet existant
1. Exporter les sauvegardes des appareils et conserver une copie du dépôt. Vérifier Spark et les règles Firestore 6.4.
2. Importer à la racine du dépôt les fichiers du ZIP. Commit ; vérifier Pages et la version 7.0. Ne pas effacer le stockage.
3. Vérifier connexion, historique, quiz, planning, import JSON et XLSX, synchronisation Mac/iPhone. Tester FSRS et PWA Safari.
4. Deux comptes distincts, même groupe : créer un défi chez le propriétaire ; vérifier la cloche et la liste du membre sans recharger ; publier un score, vérifier le classement côté propriétaire ; tester retrait, déconnexion et accès refusé pour un non-membre. Vérifier l’utilisation Firestore.
5. Avant lancement large : règles dans l’émulateur, App Check, limites d’abus, confidentialité, droits des contenus, modération, suppression des comptes et migration vers un hébergement compatible avec l’usage commercial.

## 7.1 – tests de cette livraison
- Vérification syntaxique Node de tous les scripts (cloud.js en module ES).
- Chromium via injection HTML/CSS/JS avec authentification et stockage local simulés (navigation HTTP/fichier bloquée par l'environnement).
- Guide en quatre étapes et non-réapparition après confirmation : OK.
- Import groupé du catalogue réel : 15 modules validés et importés, 2 927 944 caractères sérialisés au total (stockage simulé, pas un test de quota réel).
- Réimport de deux fichiers identiques : ignorés. JSON invalide : signalé, confirmation désactivée.
- Suppression logique d'un module et restauration : OK. Ancien état reçu ignoré, restauration plus récente acceptée : OK.
- Réimport des banques originales droit et macro : réactivation des identifiants droit/macro ; aucun doublon.
- Aucune erreur JavaScript dans ces parcours.
- Règles Firestore, configuration Firebase et data.js identiques à 7.0.
- Non testé en conditions réelles : Firebase, authentification, quotas navigateur, synchronisation réseau, Excel CDN, service worker, Safari. Pas de suppression physique des documents ou de réinitialisation des résultats.
