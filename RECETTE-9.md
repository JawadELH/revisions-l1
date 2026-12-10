# Recette bloquante — passage de 9.0 RC1 à 9.0 finale

Aucun pourcentage arbitraire : une ligne n'est validée que lorsque le test réel est documenté. Les tests simulés ne remplacent pas ces contrôles.

| Domaine | Critère d'acceptation | État RC1 |
|---|---|---|
| Migration | Sauvegarde V7.1/V8.0 puis ouverture RC1 sur Chrome et Safari ; comparer modules, ID, résultats ; redémarrage, conflit onglets, export et restauration | Simulé uniquement |
| Synchronisation | Projet Spark de test ; deux appareils, même compte, modifications concurrentes, panne réseau, reprise, désactivation, quota et révocation | Simulé uniquement |
| Sécurité | Émulateur : accès anonyme, autre compte, non-membre, propriétaire/membre, escalade, invitations, scores et limites ; test de production isolé | Kit écrit, non exécuté |
| Catalogue | Sources par notion et relecture pédagogique ; mesure des lectures et des écritures après import | 15 fichiers intégrés, relecture restante |
| Apprentissage | FSRS réel et repli, échéances, reprise, adéquation des séances, examens originaux | Parcours simulés, FSRS réel non validé |
| Bibliothèque | Import Excel, gros fichiers, ZIP corrompu, restauration et export sur Safari | ZIP testé ; Excel et Safari restants |
| Motivation/accessibilité | Contraste clair/sombre, clavier, lecteur d'écran, mouvements réduits, critères XP et activité | Partiel, audit réel restant |
| Collaboration | Défis sur comptes réels ; révocation, rôles, transfert de propriété, modération et abus | Simulé ; gestion avancée restante |
| Données | Effacement et réinitialisation synchronisés avec ancien client, compte supprimé, traitements de toutes les collections et copies | Export et procédure manuelle ; automatisation bloquée |
| Coûts | Vérifier plan Spark, mesurer consommation et comportement de dépassement | Aucune facturation activée par le code ; mesure réelle restante |
| Commercial | Hébergeur autorisant usage commercial, politique et CGU, contact, droits et délais, incident/support, droits des contenus | À compléter par l'exploitant |

Ordre : 1. émulateur ; 2. projet Spark isolé ; 3. deux appareils réels ; 4. petit pilote ; 5. corrections ; 6. décision de lancement. Ne pas modifier les règles de production pour rendre possible un effacement naïf. Les dépendances et la navigation HTTPS sont bloquées dans l'environnement de développement actuel.
