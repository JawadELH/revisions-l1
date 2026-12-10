# Révisions Studio 9.0 RC1 — mise à jour du pilote

RC1 est une version candidate, pas une version commerciale validée. Base compatible avec le format personnel et les règles de V8.1/V8.0. Aucun changement de configuration Firebase ou de règles. Aucune activation de facturation.

## Avant installation
1. Sur chaque appareil, terminer toute séance/examen en cours. Exporter une sauvegarde JSON depuis Mon compte ; la conserver privée, jamais dans GitHub. Si une synchronisation est active, la lancer manuellement et conserver quand même les exports.
2. Garder l'archive et le commit de V8.0/V8.1. Tester de préférence sur une origine distincte et un projet Spark distinct avec des comptes fictifs (un sous-dossier GitHub Pages partage l'origine du domaine et ne suffit pas à isoler IndexedDB).
3. Vérifier que les règles 6.4 ont bien été publiées pour le projet de production ; RC1 ne demande pas de les modifier. Ne pas importer les outils administrateur dans GitHub.

## Déploiement
- Décompresser le ZIP application. Importer toute son arborescence à la racine du dépôt, y compris `release9.js`, `catalogue/` et `service-worker.js`. Le dossier catalogue contient 15 modules et index.json. Ne pas supprimer les autres dossiers utiles du dépôt.
- Effectuer le commit. Fermer les autres onglets et instances de l'application ; actualiser après publication. Vérifier « Version 9.0 RC1 » en pied de page. Ne pas vider les données du navigateur.
- Vérifier le nombre de modules et l'historique avant toute nouvelle importation. Le catalogue est accessible depuis Bibliothèque → Découvrir le catalogue. Le thème est dans Mon compte → Préférences et confidentialité. Les XP se trouvent dans Progression ; la durée dans Séance ciblée ; la priorité des notifications sur la page du groupe.
- Tester deux comptes/appareils réels avec un défi, puis vérifier la synchronisation personnelle, la corbeille, les notes, un quiz et un examen. Voir RECETTE-9.md.

## Retour arrière
Si anomalie, exporter les données de chaque appareil avant toute manipulation. Revenir au commit/ZIP V8.1 uniquement après conservation des exports ; V8.0/V8.1 et RC1 partagent IndexedDB et le protocole cloud. Ne pas revenir directement à V7.1 sans procédure de récupération (son LocalStorage peut être ancien). Ne pas effacer IndexedDB pour corriger un bug. Ne pas synchroniser simultanément des versions anciennes et nouvelles. Pour un conflit entre onglets, conserver les exports avant de recharger.

## Firebase et commercialisation
- Spark : conserver la facturation désactivée. Le nombre de lectures et d'écritures gratuites est limité au niveau du projet. Les listeners consomment des lectures. Aucun Cloud Function, aucune API payante ajoutée. Pas de notification push lorsque le site est fermé.
- GitHub Pages : pilote non commercial seulement. Les conditions officielles excluent l'hébergement gratuit d'un SaaS commercial. Pour le lancement envisager Firebase Hosting, dans les quotas Spark, après vérification des conditions. Le changement de domaine change l'origine du stockage local : prévoir export/import ou synchronisation et domaine autorisé dans Firebase Auth. Configuration hosting facultative fournie, aucune commande de déploiement exécutée.
- Compléter l'identité et les coordonnées de l'éditeur/responsable du traitement, les bases légales, les durées, les droits, la modération, les droits des contenus et la procédure de support avant ouverture commerciale. Le kit de validation séparé contient la recette des règles, le projet de mentions et un inventaire de données en lecture seule. Ne jamais le publier dans le dépôt web.

Sources : https://firebase.google.com/docs/projects/billing/firebase-pricing-plans ; https://firebase.google.com/docs/firestore/pricing ; https://firebase.google.com/docs/hosting/usage-quotas-pricing ; https://docs.github.com/fr/pages/getting-started-with-github-pages/github-pages-limits ; https://www.cnil.fr/fr/conformite-rgpd-information-des-personnes-et-transparence
