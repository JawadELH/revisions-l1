# Révisions Studio 8.0 — Guide de mise à jour (bêta)

Cette version change la persistance locale et la synchronisation. Ne pas écraser la seule copie de travail ou interrompre les révisions d'un examen en cours.

## Avant toute mise à jour
1. Sur chaque appareil, ouvrir le profil de V7.1, exporter la sauvegarde JSON et vérifier que le fichier est non vide. Conserver les exports séparés et privés (ils peuvent contenir des informations personnelles).
2. Si la synchronisation était active, vérifier le statut et effectuer une synchronisation manuelle ; conserver les exports même si elle réussit. Terminer tout examen ou session en cours. Ne pas effacer les données du navigateur.
3. Conserver l'archive V7.1 et un commit/tag du dépôt. Préférer un environnement de test séparé, avec un projet Firebase Spark distinct et des comptes fictifs, pour ne pas altérer les données réelles. Un sous-dossier GitHub Pages partage l'origine du domaine, donc ne suffit pas à isoler les données locales.

## Déploiement de la bêta
- Extraire l'archive ; index.html, les JS/CSS et le dossier catalogue/ sont à la racine. Déployer l'arborescence entière (pas uniquement les fichiers JSON). Le dossier catalogue doit être conservé avec ses 16 fichiers JSON, dont index.json.
- Firebase : aucun besoin d'activer Blaze. Les fichiers de règles existants et la configuration sont inchangés par rapport à V7.1 ; vérifier que les règles 6.4 ont bien été publiées. Pour le projet de test uniquement, utiliser sa propre configuration Firebase et ses règles, sans copier les données privées.
- Après publication : fermer les autres onglets de l'application, actualiser et vérifier « Version 8.0 ». Ne pas activer simultanément plusieurs versions du client. L'ancienne copie LocalStorage est utilisée uniquement si aucune sauvegarde IndexedDB n'existe pour ce compte, puis conservée en secours.
- Vérifier les modules et l'historique AVANT d'ajouter de nouveaux modules. Ouvrir Bibliothèque → Découvrir le catalogue → Tout sélectionner (ou choisir) → Ajouter → Importer la sélection. Aucun téléchargement ZIP n'est nécessaire pour le catalogue. Le ZIP reste importable via Bibliothèque → Importer des fichiers.
- Vérifier notes et favoris, quiz rapide, examens, planning, archives/corbeille, import JSON et Excel, connexion Google et email. Tester une synchronisation manuelle, puis deux comptes/appareils réels avec défis et classement. Voir RECETTE-9.md.

## En cas de problème
Ne pas vider IndexedDB ou LocalStorage. Exporter une nouvelle sauvegarde si possible et noter le message d'erreur. En cas de conflit entre onglets, conserver les exports de chaque onglet avant de fermer/recharger. Si retour à V7.1 nécessaire, sa copie LocalStorage peut être ancienne : exporter d'abord les nouvelles données V8.0 et ne pas synchroniser une version ancienne avant d'avoir défini la procédure de récupération. Ne pas remplacer une sauvegarde récente par un export ancien.

## Hébergement commercial futur
GitHub Pages est réservé ici au pilote : ses conditions excluent l'usage comme hébergement gratuit d'un SaaS commercial. Un fichier firebase.json optionnel ne configure que l'hébergement statique ; il n'active ni facturation ni autres produits. Firebase Hosting propose des sous-domaines web.app et firebaseapp.com et des quotas Spark. Avant usage commercial, vérifier les conditions et quotas applicables, prévoir une recette de migration d'origine (IndexedDB est par origine), autoriser le nouveau domaine dans Authentication et tester les liens de partage. Ne pas utiliser firebase deploy sans sélection explicite du projet ; une commande éventuelle `firebase deploy --only hosting --project <projet-de-test>` ne déploie que l'hébergement. Non exécutée ici.

Sources officielles :
- https://docs.github.com/fr/pages/getting-started-with-github-pages/github-pages-limits
- https://firebase.google.com/docs/hosting/quickstart?hl=fr
- https://firebase.google.com/docs/hosting/full-config?hl=fr
- https://firebase.google.com/docs/hosting/usage-quotas-pricing?hl=en
