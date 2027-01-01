# i40Pilot depuis votre assistant IA

[Tester sans compte dans Excel](../examples/data/machine-downtime-sample.xlsx) · [Demander un livrable par mail](mailto:ai@i40pilot.app) · [English](../README.md)

## Essayer en lecture seule

Ajoutez ce serveur MCP distant à votre assistant, choisissez OAuth, puis connectez-vous à i40Pilot. Sélectionnez un seul projet et gardez la lecture seule.

```text
https://api.i40pilot.app/mcp
```

- **ChatGPT** — si votre espace le permet, ouvrez **Plugins → + → Ajouter un serveur MCP personnalisé**. Indiquez l’adresse ci-dessus et vérifiez les outils détectés.
- **Claude** — ouvrez **Paramètres → Connecteurs** et ajoutez un connecteur personnalisé.
- **Autres clients** — [configuration de Claude Code, Cursor et VS Code](../README.md#connect-your-assistant). Il faut gérer le transport HTTP en continu et la connexion OAuth du serveur.

Essayez cette demande avec les durées fictives suivantes.

> Avec i40Pilot, sans rien enregistrer, calcule le délai de redémarrage. Après 20 min de préparation A, la réparation B dure 50 min et le contrôle C dure 30 min en parallèle. Le redémarrage D prend 15 min après la fin des deux. Quelle marge a le contrôle ? S’il dure 30 min de plus, de combien le redémarrage sera-t-il retardé ? Donne les deux chemins critiques.

**Le retard est de 10 minutes.** Le contrôle avait 20 minutes de marge. La durée totale passe de 85 à 95 minutes. Le chemin critique passe de A → B → D à A → C → D. [Voir la requête exacte](../examples/restart.json).

Ce calcul utilise `schedule_cpm` et coûte zéro crédit IA i40Pilot. Chaque appel compte dans le quota du compte. Votre assistant peut avoir son propre tarif.

## Demander un fichier par mail

Écrivez à **[ai@i40pilot.app](mailto:ai@i40pilot.app?subject=Demande%20de%20livrable)**. Précisez l’usage, les données disponibles, le format attendu et les points à vérifier. Commencez avec un exemple non confidentiel. Demandez confirmation de la faisabilité, du délai, du prix éventuel et du moyen de transfert. Une personne peut devoir valider la réponse.

> Bonjour, pour une consultation fournisseur, je souhaite un fichier STEP AP242 et un plan coté en PDF. Je peux fournir un croquis coté. Indiquez-moi les cotes qui manquent et comment vous transmettre le fichier. Signalez les pièces maillées et les points non vérifiés. Confirmez le délai et le coût avant de commencer. Aucun envoi au fournisseur.

[Exemple coté et contrôles](../examples/handoff.md#engineering) · [Planning et simulation](../examples/handoff.md#planning) · [Document de passation](../examples/handoff.md#documents)

## Vérifier un résultat avec Excel

Ouvrez le [classeur d’exemple](../examples/data/machine-downtime-sample.xlsx) ou importez une copie dans un projet de test. Demandez à l’assistant de classer les causes par somme des minutes d’arrêt, arrêts planifiés compris. Comparez au [tableau de référence](../examples/downtime.md). Les 199 lignes représentent 7 895 minutes cumulées sur les machines. Des arrêts simultanés peuvent se chevaucher.

## Éviter les confirmations inutiles

Le client peut renouveler sa connexion OAuth. Chaque assistant garde ses propres réglages et votre organisation peut imposer des confirmations. Si votre client le permet, mémorisez seulement les lectures à faible risque. Gardez une confirmation pour un envoi, une publication, une suppression ou une dépense.

Après un changement, actualisez la liste des outils dans votre client. Pour créer un document, modifier un planning ou enregistrer un export, vérifiez les droits accordés au projet. [Découvrir les outils et leurs limites](tools.md).

## Partager un essai

[Proposez un exemple reproductible](https://github.com/DigitalFactoryFr/i40pilot-mcp/issues/new?template=tool.yml) avec la demande, le résultat et un moyen indépendant de le vérifier. Changez une seule donnée pour montrer son effet. Utilisez des données fictives. Ne publiez aucun secret, lien temporaire ou document client.
