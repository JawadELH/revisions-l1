# V6 — vérifications du pilote

## Effectué dans l'environnement de création
- `node --check app.js`, `node --check studio.js`, `node --input-type=module --check < cloud.js` : OK.
- Chromium 390 x 844 avec scripts chargés en ligne et stockage local simulé : 137 + 119 questions, examen droit 74/40 sans retour, abandon, feuille blanche et auto-évaluation, import du module exemple, flashcard et planification par paliers, préférences du planning, récupération d'un compteur V1 simulé, séparation invité/UID, écran Communauté local sans erreur JS : OK.
- Le navigateur bloque la navigation réseau de test ; Firebase, SheetJS, FSRS via CDN et le service worker réel n'ont pas été exécutés. Le fichier modèle XLSX a été généré et inspecté, pas testé via le lecteur JS. Les règles Firestore/Storage ne sont pas compilées ni testées dans un émulateur ici.

## Recette à exécuter sur le projet de TEST avant toute production
| Cas | Résultat attendu |
|---|---|
| Google et e-mail avec compte A | Authentification réussie |
| Compte non allowlisté | Toutes lectures/écritures Firestore protégées refusées |
| A tente de lire/écrire v6Users/B | Refus |
| A s'attribue v6Admins/allowedUsers/v6Verified | Refus |
| A tente de modifier une publication ou tentative immuable | Refus |
| A publie un module privé de groupe | Seuls membres autorisés peuvent le lire |
| Non membre B ouvre le code du groupe | Refus |
| A retire B du groupe | Nouveaux accès de B refusés ; copies locales non révocables |
| A publie un lien non répertorié | B autorisé avec code peut ouvrir ; absent de bibliothèque |
| A ajoute une note, un favori et un signalement | Création correcte ; admin peut modérer |
| A demande certification | Statut pending ; aucun badge automatique |
| Admin valide après contrôle | Badge et domaine affichés ; refus si non-admin |
| Admin relit sa propre publication | Refus |
| A et B utilisent le même navigateur séparément | Aucun historique de l'autre compte visible |
| Deux appareils du même compte, essais différents | Tous les événements uniques présents après deux synchronisations |
| Déconnexion pendant synchronisation | Pas de fuite d'un compte dans l'autre |
| Export/import des sauvegardes V1 et V2 | Anciens historiques et identifiants conservés, doublons évités |
| Import XLSX modèle, modification, export, réimport | Données identiques ; types/formules invalides refusés |
| FSRS sur plusieurs évaluations | Dates valides, état FSRS persisté ; fallback clairement indiqué |
| iPhone Safari / PWA, Mac Safari | Écrans, import, connexion popup, reprise et sauvegarde |
| Réseau coupé | Modes locaux disponibles après cache ; erreur cloud claire |
| Storage (si Blaze et activé) : B lit le PDF de A | Refus |
| Storage : faux MIME, >5 Mo, fichier malveillant, suppression | Contrôles et politique réels avant collecte |
| App Check, charge et quotas | Mesurer, durcir et contrôler avant communauté publique |

## Non livré comme fonctionnalité opérationnelle
Notifications push distantes, recommandations personnalisées avancées, invitations automatiques, rôles contributeurs, score de réputation agrégé, abonnements aux mises à jour, validation par plusieurs experts, certification multiple et expiration, modération à grande échelle, suppression totale du compte et de ses données, App Check et tests de sécurité en production.

## Adaptation au dépôt existant V6.0.1
Configuration Web issue de la transcription exacte fournie par le propriétaire ; migration cloud V2 explicite ajoutée. Pas de validation réseau réelle ni de test des règles dans un émulateur. Vérifier aussi restauration du commit V2, lecture du snapshot historique du même UID et refus des autres UID.
- Nouveau test Chromium avec scripts locaux injectés et stockage simulé : compte A importe le compteur V1/V2, compte B ne peut pas importer ce stockage lié à A, données séparées, ancien stockage intact, 137 + 119 questions et examen droit 74 questions sans retour : OK. La navigation réseau est bloquée dans cet environnement ; le service worker, les CDN et le SDK Firebase connecté ne sont pas validés.
