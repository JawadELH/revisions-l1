# Révisions Studio 6.1 — recette de mise en service

## Tests effectivement exécutés

- Syntaxe de `app.js`, `studio.js`, `cloud.js` (module ES) et `service-worker.js` vérifiée avec Node.
- Banque `data.js` comparée à celle de la V6.0.1 : identique. 137 questions de droit et 119 de macroéconomie.
- Chromium en 390 × 844 avec scripts et CSS du paquet injectés et stockage local simulé : aucun débordement horizontal constaté sur l'accueil ; affichage du nouveau tableau de bord.
- Examen de droit 74 questions / 40 minutes et tiers temps 54 minutes, pas de retour ; macroéconomie 20 questions choisies / 30 minutes, retour possible ; sélection de réponse, fin d'examen et historique.
- Mode feuille blanche, correction, auto-évaluation, import JSON, doublon créé comme copie indépendante, flashcards avec repli par paliers, planning, profil, aide et message d'accès communautaire hors ligne.
- Migration de l'ancien compteur local, refus de réimporter l'ancien espace associé à un autre compte, préservation de l'ancien stockage, séparation des comptes, export avec UID et rejet de sauvegarde V6 d'un autre compte.
- Contrôle du répertoire ZIP du modèle XLSX réel, rejet d'une archive invalide. **Le lecteur SheetJS n'a pas été exécuté.**
- Test Node du moteur cloud avec API et stockage simulés : autorisation/administrateur, mémorisation de la synchronisation, union de deux événements provenant de deux appareils simulés, import du snapshot V2, compte non autorisé bloqué au niveau du client.

Ces tests ne comportent pas de connexion réelle à Firebase. La navigation réseau du navigateur de test et la résolution DNS externe étaient indisponibles. Les règles Firestore/Storage ne sont pas compilées ni évaluées par un émulateur. Le SDK Firebase, FSRS, SheetJS, App Check et le service worker sur un vrai hébergement ne sont pas validés. Les tests de synchronisation simulée n'évaluent pas l'application réelle des règles, les conflits réseau ou les quotas.

## Recette sur le projet réel — obligatoire avant de déclarer la mise en service validée

Sauvegarder avant le déploiement. Utiliser deux comptes distincts et des données fictives pour tester les permissions. Ne pas tester sur l'historique de la sœur sans sauvegarde.

| Test | Résultat attendu |
|---|---|
| Ouvrir le site après le déploiement | Version 6.1, 256 questions, aucune erreur console |
| Connexion Google sur Mac et Safari iPhone | Connexion réussie au même UID |
| Connexion e-mail, récupération mot de passe | Connexion et e-mail de récupération fonctionnels |
| Compte A sans allowedUsers | Révision locale OK ; cloud et communauté refusés |
| Autoriser A puis Synchroniser | Statut autorisé, sauvegarde créée |
| Compte A sans v6Admins | Pas d'accès administrateur |
| Compte B avec v6Admins et allowedUsers | Administration visible et opérations réservées |
| A tente d'écrire allowedUsers/v6Admins/v6Verified | Refus des règles |
| A tente de lire/écrire v6Users/B et snapshot V2 de B | Refus des règles |
| Répondre sur Mac et sur iPhone, synchroniser deux fois | Les deux nouvelles tentatives apparaissent |
| Fermer/rouvrir le site après première sync | Synchronisation relancée pour le compte |
| Couper/rétablir le réseau | Révision locale conservée, synchronisation récupérable |
| Déconnexion puis compte B sur le même navigateur | Aucune progression de A visible |
| Import V1/V2 sur même navigateur, puis cloud V2 | Historique préservé, pas de doublon après deuxième import |
| Publier un module non répertorié | Visible par code/lien aux comptes autorisés, absent bibliothèque publique |
| Mes publications | Inclut les publications du compte uniquement |
| Groupe privé, ajouter B puis retirer B | Accès permis puis refusé aux nouvelles lectures |
| Avis, signalements et modération | Création autorisée, résolution/retrait réservés |
| Demande qualification, consultation, décision | Seul admin peut attribuer après contrôle réel |
| Admin relit sa propre publication | Refus |
| Excel modèle > import > export > réimport | Données cohérentes, aucun champ perdu |
| FSRS avec réseau disponible | État FSRS et dates cohérents, sinon repli affiché |
| PWA installée sur iPhone, mise à jour et hors ligne | Version actualisée sans effacement, révision locale accessible |
| App Check (optionnel, avant accès public) | Métriques valides avant enforcement |

## Non livré comme fonctionnalité opérationnelle

Notifications push distantes, recommandations personnalisées avancées, invitations automatiques, rôles contributeurs, réputation agrégée, abonnement aux mises à jour, validation par plusieurs experts, certification multiple et expiration, modération à grande échelle, suppression totale automatisée du compte et de ses données, collecte réelle des justificatifs, App Check activé et tests de sécurité en production.

## Retour arrière

Conserver le ZIP de la V6.0.1 (ou V2.1 précédente), le SHA du commit et l'ancien fichier de règles. Restaurer les fichiers précédents en cas de problème. La V6.1 conserve la compatibilité des chemins de stockage V2 et V6. Ne pas supprimer les données locales ou Firestore. Les données V6 ne sont pas automatiquement converties au format V2.
