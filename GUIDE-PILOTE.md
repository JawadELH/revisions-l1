# Installation Révisions Studio 9.2 RC1

1. Sauvegarder les historiques depuis tous les appareils utilisés et conserver une copie du dépôt actuel et des règles Firestore actuelles.
2. Dans un projet de test gratuit isolé, valider les nouvelles règles avec le kit séparé (facultatif pour le pilote, recommandé avant publication sur le projet réel). Ne pas activer Blaze ni les suppressions TTL.
3. Console Firebase > Firestore Database > Règles : publier le contenu complet de `firestore.rules` fourni avec cette version. Il conserve les règles 6.4 et ajoute uniquement `v92Apero`. Si tu as personnalisé les règles depuis la version 6.4, fusionner uniquement la nouvelle section au lieu d'écraser tes modifications.
4. GitHub : décompresser l'archive, déposer les fichiers à la racine en conservant le dossier `catalogue/`, effectuer le commit. Ne pas publier le kit de validation séparé. Ne rien modifier dans firebase-config.js, Authentication ni Storage. Ne pas supprimer de collections.
5. Actualiser le site (Cmd + Shift + R), contrôler la version 9.2 RC1. Sur iPhone, fermer/réouvrir la PWA. Vérifier les modules, notes, historiques, et la synchronisation entre appareils.
6. Aujourd'hui : Déclic du jour, mises en situation, mode Objectif, laboratoires. Progression : empreinte, mémoire, fausses certitudes, passeport. Ensemble : Mode Apéro, groupes et missions collectives.
7. Apéro : créer un salon, choisir un objectif de 20/30/50 points, copier le lien, le transmettre à un ami connecté ; chacun répond à 10 questions et publie ses points. Contrôler les deux scores, fermeture par l'hôte et expiration. Le salon n'est pas un groupe permanent. Pas de notification lorsque l'application est fermée ; pas de manche simultanée imposée.
8. Les salons expirés restent physiquement dans Firestore. Sur Spark, ne pas activer TTL : prévoir nettoyage manuel des documents `v92Apero/{id}/players` puis du document salon expiré depuis la console, sans toucher aux anciennes collections. Avant commercialisation, définir durée de conservation et procédure d'effacement.

Cette version est candidate pilote, pas validée en production. En cas de retour arrière, restaurer le code précédent ; les données existantes ne sont pas supprimées. Les nouvelles règles additives restent compatibles avec les anciennes versions, hors fonctions Apéro nouvelles.
