# Révisions Studio 10.0 RC1 — Guide du pilote

## Avant toute mise à jour
- Exporter les sauvegardes personnelles depuis chaque appareil et chaque compte. Conserver la V9.3 et les règles Firestore actuellement publiées. Ne pas effacer de collection ni de stockage navigateur.
- Rester sur Spark. Ne pas activer Blaze, TTL, Cloud Functions ou un service de stockage payant. Le service peut être limité en cas de dépassement des quotas.
- Les références catalogue compactes de V9.3 sont conservées à l'identique. Ne pas revenir à V9.2 ou antérieure sans reconstituer les modules depuis les sauvegardes. Tous les appareils doivent être à jour.
- La V10 est une candidate : **ne pas publier les règles nouvelles sur le projet utilisé quotidiennement avant d'avoir exécuté les tests de sécurité et une recette isolée**.

## Installation pilote
1. Décompresser séparément le kit privé et exécuter les tests d'émulateur dans `demo-revisions-studio`. Aucun test ne doit viser le projet réel. Tester une copie de l'application avec des comptes et modules de démonstration ; ne pas migrer une base de production.
2. Sauvegarder puis publier les règles de l'application `firestore.rules` après validation. Si tes règles V9.3 ont été personnalisées, ajouter uniquement les sections `v10Apero`, `v10Erasure`, `v10Editorial` et conserver les autres règles personnalisées.
3. Décompresser les 71 fichiers de l'application à la racine du dépôt. Préserver `catalogue/`, les scripts, les deux banques originales et les fichiers statiques. Ne pas importer le kit privé. Commit. Vérifier la version 10.0 RC1 et actualiser les autres appareils.
4. Ne pas changer le projet Firebase, les comptes, les autorisations administrateur ou le mode de facturation. Si un test échoue, garder les sauvegardes ; ne pas effacer le stockage.

## Parcours à vérifier
- Aujourd’hui > Personnaliser : choisir le mode études, professionnel, curiosité ou social. En l’absence de préférence, l’accueil reste neutre ou utilise la situation déclarée. Le programme existant reste accessible.
- Bibliothèque > Module > Aller plus loin : « Évaluer mon point de départ » (10 questions, non certifiant), « Entraînement ciblé » (priorité aux erreurs et questions encore inédites). Progression > Carnet des erreurs. Pendant une correction, consulter la source ou signaler une erreur.
- Profil > Données et confidentialité : exporter, suspendre la synchronisation, transmettre une demande d'effacement. La demande ne supprime pas automatiquement les données. Le compte et les modules restent en place jusqu'au traitement administratif.
- Administrateur > Exploitation et signalements : charger les files d'attente bornées, clôturer un signalement après vérification, consulter la console d'utilisation. La fermeture d'un signalement ne modifie pas le contenu du catalogue.
- Apéro > créer un salon : les nouveaux codes commencent par x ; les anciens codes restent acceptés par la V10. Les anciens clients ne peuvent pas accéder aux nouveaux salons. Les parties proposent 13 catégories et 3 modes. L'hôte peut volontairement confier le rôle à un joueur présent. La revanche crée un nouveau salon, et les anciens participants peuvent y rejoindre depuis l'écran final. Le jeu local conserve automatiquement les pseudos pour la revanche.
- Les équipes sont comparées selon le pourcentage du maximum possible par joueur sur la partie complète. Il ne s'agit pas d'une compétition certifiée. Les choix individuels sont toujours techniquement lisibles par les comptes autorisés qui connaissent le code. Pas de remplacement automatique d'un hôte déconnecté.
- Tester également la reprise hors connexion, Safari, PWA, import Excel et FSRS ; ces points n'ont pas été validés sur un appareil réel.

## Exploitation et lancement
Le kit privé contient un inventaire de compte en lecture seule et un nettoyage limité aux salons v93/v10 expirés depuis 24 h, en aperçu par défaut. Ne pas publier ces scripts. GitHub Pages reste réservé au pilote ; avant commercialisation, utiliser un hébergement compatible (configuration Firebase Hosting fournie, à tester) et compléter les mentions juridiques. L'activation de services facturés n'est pas requise par cette version.
