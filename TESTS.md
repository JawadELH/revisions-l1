# Révisions Studio 6.3 — Vérifications

## Tests réellement exécutés

- Syntaxe JavaScript : `node --check` pour les scripts classiques ; `node --input-type=module --check < cloud.js` pour le module.
- Banque de questions : SHA-256 de `data.js` identique au fichier de la V1 (`a98efa4b48d27c9b48fcc8a2f9f986fcce92760372330ac394eddc3cd2edd1c0`).
- Chromium (Playwright), 1440 × 900 et 390 × 844. Les services Firebase sont remplacés dans le harnais de test par un SDK simulé et des données fictives. Ce code de simulation n'est pas inclus dans le site.
- Accueil inaccessible et DOM des révisions vide avant connexion ; écran de connexion et création de compte ; compte non vérifié bloqué puis réouverture après vérification simulée ; connexion vérifiée ; déconnexion et séparation des données.
- Navigation latérale sur ordinateur, barre inférieure sur mobile, contrôle de débordement horizontal sur accueil et communauté, menu de plateforme seulement pour l'administrateur simulé.
- Nouveau compte vide, activation des modules d'exemple, examen de droit (74 questions, 40 minutes, pas de retour), import JSON du module exemple, partage dans un groupe.
- Deux comptes fictifs : création du groupe, génération d'invitation, acceptation, récupération du groupe, affichage de la publication chez le membre, absence des commandes du propriétaire chez le membre, départ du groupe. Invitation d'ami à usage unique et acceptation avec affichage du contact. Aucune erreur JavaScript relevée dans ces parcours.

## Recette obligatoire sur Firebase réel (non exécutée ici)

1. Publier les règles dans la console. Vérifier que la compilation réussit. Les règles n'ont pas été compilées ou exécutées dans un émulateur Firestore dans cet environnement.
2. Avec un compte A vérifié et un compte B vérifié, vérifier la connexion, la création d'un compte e-mail, son blocage avant vérification, le renvoi du lien, et la vérification d'adresse. Tester également une session hors ligne.
3. Vérifier A administrateur global uniquement si `v6Admins/A.enabled=true`. B ne doit pas voir l'espace de modération et ne doit pas pouvoir écrire dans `v6Admins`, `allowedUsers`, `v6Verified`, `v6Reviews` ni dans les données personnelles de A (tester via simulateur de règles ou émulateur, pas uniquement en observant l'interface).
4. A crée un groupe. B, non membre, ne doit pas pouvoir consulter le groupe ni sa publication privée avant invitation. A génère un lien ; B accepte ; B peut consulter, publier et quitter. B ne peut pas générer ou révoquer les invitations de A, supprimer les membres ni attribuer des rôles. A peut modérer les publications du groupe. Tester un lien révoqué et un lien expiré. Vérifier qu'un groupe créé par B est administré par B sans droits globaux.
5. Créer une invitation d'ami avec A ; l'accepter avec B ; vérifier les deux listes. Un compte C ne doit pas pouvoir accepter le même lien une seconde fois ni lire le lien accepté. Tester révocation et expiration.
6. Tester la publication de modules public / lien / groupe, les droits de lecture, les favoris, le retrait et les copies. Les requêtes Firestore doivent utiliser les filtres et limites attendus ; contrôler les messages de permissions/index. Tester import et export Excel, FSRS, règles de versionnement.
7. Avec le vrai compte de la sœur, exporter une sauvegarde sur chacun des appareils, vérifier les modules et l'historique, importer l'ancien historique si nécessaire et activer la synchronisation. Ne pas mélanger les comptes. Tester une nouvelle session sur Mac et sa récupération sur iPhone.
8. Vérifier Safari iPhone, PWA installée, actualisation de la version et retour arrière. Vérifier le mot de passe oublié. Tester la politique de blocage en mettant `allowedUsers/B.enabled=false` puis en vérifiant l'accès avec B. Réactiver uniquement si souhaité.

## Limites

Les résultats des tests simulés ne prouvent pas la sécurité Firestore ni la compatibilité Safari. Les justificatifs restent désactivés ; pas de certification automatique. Le site GitHub est public et les fichiers statiques sont lisibles même sans connexion. Avant une ouverture large : tests de règles négatifs avec émulateur, App Check et contrôle des abus, gestion des quotas, procédures de modération et de suppression des données, informations de confidentialité.
