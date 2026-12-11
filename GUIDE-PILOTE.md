# Révisions Studio 11.0 RC1 — Guide du pilote

## Avant toute mise à jour
- Exporter les sauvegardes personnelles depuis chaque appareil et chaque compte. Conserver la V10 et les règles Firestore actuellement publiées. Ne pas effacer de collection ni de stockage navigateur.
- Rester sur Spark. Ne pas activer Blaze, TTL, Cloud Functions ou un service de stockage payant. Le service peut être limité en cas de dépassement des quotas.
- Les références catalogue compactes de V9.3 sont conservées à l'identique. Ne pas revenir à V9.2 ou antérieure sans reconstituer les modules depuis les sauvegardes. Tous les appareils doivent être à jour.
- La V11 est une candidate. Les règles Firestore sont strictement identiques à la V10. Ne modifier aucune règle déjà à jour ; si tu viens d’une version plus ancienne, valider d’abord les règles V10 dans un projet de démonstration isolé.

## Installation pilote
1. Décompresser séparément le kit privé et exécuter les tests d'émulateur dans `demo-revisions-studio`. Aucun test ne doit viser le projet réel. Tester une copie de l'application avec des comptes et modules de démonstration ; ne pas migrer une base de production.
2. Si les règles V10 ont déjà été installées et validées, ne rien modifier dans Firebase. Sinon, suivre la migration V10 (sauvegarde, tests d’émulateur puis fusion des règles personnalisées) avant déploiement.
3. Décompresser les 74 fichiers de l'application à la racine du dépôt. Préserver `catalogue/`, les scripts, les deux banques originales et les fichiers statiques. Ne pas importer le kit privé. Commit. Vérifier la version 11.0 RC1 et actualiser les autres appareils.
4. Ne pas changer le projet Firebase, les comptes, les autorisations administrateur ou le mode de facturation. Si un test échoue, garder les sauvegardes ; ne pas effacer le stockage.

## Nouveautés de la V11
- Aujourd’hui > Commencer ma séance : un clic si au moins un module actif ; les modules sélectionnés dans le planning sont privilégiés, sinon la bibliothèque active. Le choix de la durée (30 s, 1, 2, 5, 10 ou 20 min) et du mode (surprise, mémoire, découverte, défi) est facultatif. Durées estimatives, aucun chronomètre imposé.
- Pause puis Reprendre : la séance mixte reste dans la sauvegarde IndexedDB de ce compte sur cet appareil. Les réponses déjà validées sont enregistrées avec un identifiant unique. Les examens, sessions classiques et flashcards gardent leurs propres moteurs. Un quiz/examen en cours est prioritaire.
- Le moteur alterne quiz, rappel écrit (si le module contient des questions W), rappel actif, auto-explication et associations de deux questions. Le rappel actif et l’auto-explication sont des auto-évaluations, pas des réponses objectivement notées. Les autres méthodes, cas pratiques et expérimentations restent accessibles dans les modules, sans être automatiquement mélangés à chaque séance.
- La difficulté évolue à partir des réussites/erreurs observées, par ajout/retrait des propositions de réponse lorsque c’est pertinent. Pas de calibration psychométrique. Le compagnon affiche les raisons de la sélection ; pas de chatbot ni API IA.
- Première connexion : guide facultatif, choix d’un domaine, ajout explicite d’un module officiel et jusqu’à trois activités. Un objectif peut ensuite être choisi. Les anciens utilisateurs ne sont pas forcés à recommencer le guide.
- Bibliothèque > Module > Mes missions : choisir un chapitre, travailler environ cinq minutes et visualiser la couverture. Terminer une mission ne signifie pas maîtriser tout le chapitre.
- Progression > Ce que je retiens : lancer les tests différés. Les intervalles sont calculés depuis la dernière réponse objective enregistrée sur une notion (7–29 jours, 30 jours ou plus), recontrôlés lors de la réponse. Les tests ne contrôlent pas les expositions externes et ne prouvent pas à eux seuls un gain causal de mémorisation. Les dates ont été simulées pour les tests ; aucune étude longitudinale n’a été réalisée.
- Résultats objectifs et auto-évaluations utilisent les collections privées `events` et `practice` existantes. La session mixte en cours, les préférences, les bilans locaux de séances et le temps avant le premier exercice restent locaux ; ils ne sont pas synchronisés entre appareils. Pas de télémétrie externe. L'export inclut l'état local, mais sa restauration inter-appareils n'est pas implémentée pour ces nouveaux champs.
- Vérifier la connexion, les anciens modules, un quiz classique, un examen, Apéro et le mode sombre avant de partager l'application.

## Parcours V10 conservés à vérifier
- Aujourd’hui > Personnaliser : choisir le mode études, professionnel, curiosité ou social. En l’absence de préférence, l’accueil reste neutre ou utilise la situation déclarée. Le programme existant reste accessible.
- Bibliothèque > Module > Aller plus loin : « Évaluer mon point de départ » (10 questions, non certifiant), « Entraînement ciblé » (priorité aux erreurs et questions encore inédites). Progression > Carnet des erreurs. Pendant une correction, consulter la source ou signaler une erreur.
- Profil > Données et confidentialité : exporter, suspendre la synchronisation, transmettre une demande d'effacement. La demande ne supprime pas automatiquement les données. Le compte et les modules restent en place jusqu'au traitement administratif.
- Administrateur > Exploitation et signalements : charger les files d'attente bornées, clôturer un signalement après vérification, consulter la console d'utilisation. La fermeture d'un signalement ne modifie pas le contenu du catalogue.
- Apéro > créer un salon : les nouveaux codes commencent par x ; les anciens codes restent acceptés par la V10. Les anciens clients ne peuvent pas accéder aux nouveaux salons. Les parties proposent 13 catégories et 3 modes. L'hôte peut volontairement confier le rôle à un joueur présent. La revanche crée un nouveau salon, et les anciens participants peuvent y rejoindre depuis l'écran final. Le jeu local conserve automatiquement les pseudos pour la revanche.
- Les équipes sont comparées selon le pourcentage du maximum possible par joueur sur la partie complète. Il ne s'agit pas d'une compétition certifiée. Les choix individuels sont toujours techniquement lisibles par les comptes autorisés qui connaissent le code. Pas de remplacement automatique d'un hôte déconnecté.
- Tester également la reprise hors connexion, Safari, PWA, import Excel et FSRS ; ces points n'ont pas été validés sur un appareil réel.

## Exploitation et lancement
Le kit privé contient un inventaire de compte en lecture seule et un nettoyage limité aux salons v93/v10 expirés depuis 24 h, en aperçu par défaut. Ne pas publier ces scripts. GitHub Pages reste réservé au pilote ; avant commercialisation, utiliser un hébergement compatible (configuration Firebase Hosting fournie, à tester) et compléter les mentions juridiques. L'activation de services facturés n'est pas requise par cette version.
