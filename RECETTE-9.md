# Conditions de passage à 9.0 — recette de mise en production

**Version actuelle : 8.0 bêta.** Ne pas assimiler un test simulé à une validation de sécurité ou de conformité.

| Domaine | Situation | Critère d'acceptation avant V9.0 |
|---|---|---|
| Migration | Code livré, adaptateur simulé | Chrome et Safari réels : ancien compte avec historique, migration, fermeture/rechargement, intégrité des questions/résultats, conflit deux onglets, quota et export |
| Synchronisation | Delta livré, serveur simulé | Émulateur et projet Spark de test : deux appareils, hors-ligne, reconnexion, écritures simultanées, révocation, erreurs réseau, compte changé, quota mesuré |
| Sécurité | Règles inchangées | Tests allow/deny : accès anonyme, autre compte, non-membre, propriétaire/membre, escalade admin, publication privée, requêtes limites, invitations expirées, score invalide |
| Catalogue | 15 fichiers statiques | Relecture pédagogique, sources par notion, mesure des lectures/écritures ; envisager des références synchronisées seulement avec protocole rétrocompatible |
| Bibliothèque | ZIP, notes, édition livrés | Excel réel, grands fichiers, archives corrompues, recherche, export et restauration sur Safari |
| Apprentissage | Séance ciblée livrée | FSRS vs repli, échéances, reprise de séance, critères de progression, évaluation de l'algorithme |
| Motivation | Activité et accomplissements livrés | Accessibilité des animations, contraste, navigation clavier et lecteur d'écran, indicateurs non trompeurs |
| Groupes | Défis en direct conservés | Tests avec utilisateurs réels, gestion de rôles, invitations et départs, modération, traitement des abus ; scores déclaratifs assumés |
| Données | Export / corbeille réversible | Protocole d'effacement physique et réinitialisation sans résurrection, traitement de toutes les collections et copies, procédure de demande de suppression de compte, vérification de conservation |
| Commercial | Hébergement pilote | Hébergeur autorisant usage commercial, conditions d'utilisation, information et droits des utilisateurs, responsable de traitement, droits des contenus, processus de support et de sécurité ; aucune promesse de conformité sans vérification |
| Coûts | Spark, pas de fonctions payantes | Mesurer quotas sur scénario d'usage, vérifier absence de facturation, comportement si quotas dépassés ; pas de promesse de capacité illimitée |

## Ordre de validation conseillé
1. Tests locaux et règles dans l'émulateur ; 2. projet Spark de test ; 3. deux appareils réels ; 4. petit pilote avec volontaires ; 5. corrections ; 6. décision de lancement commercial. La suppression physique nécessite une modification explicite du protocole et des règles, car la règle personnelle actuelle interdit delete ; ne pas l'activer naïvement (les appareils anciens pourraient recréer les données).
