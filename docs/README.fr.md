# dsh-conversation-float

Place la conversation en cours dans une fenêtre flottante à l'intérieur de DSH.

[English](../README.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md)

## Aperçu

Le plugin déplace la conversation elle-même dans une fenêtre flottante à l'intérieur de DSH au lieu d'en dessiner une seconde copie ; la saisie, l'envoi et le changement de vue se comportent donc exactement comme dans la colonne centrale.

## Fonctionnalités

- **Fenêtre flottante** : la barre de titre se fait glisser pour déplacer la fenêtre, le coin inférieur droit redimensionne, une barre de défilement dédiée est présente. 450×720 par défaut, 320×240 minimum ; une fenêtre qui allait quitter la zone visible y est ramenée.
- **Changer de place** : maintenir la barre de titre environ 1,2 s pour entrer dans le choix de la zone, puis glisser vers la gauche, le centre ou la droite. À gauche, la conversation est rangée ; au centre, la fenêtre se ferme et la conversation revient ; à droite, elle s'ancre comme onglet de la barre droite.
- **Barre des tâches gauche** : une ligne par fenêtre ouverte. Un clic rappelle la fenêtre ; la ligne disparaît à la fermeture.
- **Ancrage à droite** : la conversation s'ancre comme onglet dans la barre droite et est enregistrée avec la disposition de barre droite de cette session. Si la barre droite est repliée, une entrée de rappel portant l'icône de la barre droite apparaît à gauche ; un clic revient à la session et déploie la barre droite.
- **Fenêtres multiples** : une fenêtre par session ; un clic la met au premier plan. La fenêtre d'une session qui n'est pas la session courante affiche une transcription en lecture seule ; au premier plan, elle propose « Passer à cette conversation ».
- **Masquer l'interface** : tant qu'une fenêtre existe, le bouton de l'en-tête de conversation bascule entre « Masquer DSH » et « Afficher DSH » et masque l'interface DSH hors de la fenêtre flottante ; Esc la rétablit. Si la dernière fenêtre est rangée alors que l'interface est masquée, celle-ci revient et les deux barres latérales se replient.
- **Groupement de fenêtres** : le bouton grille à quatre panneaux entre réduire et fermer ouvre un sélecteur de cellules avec deux colonnes ou quatre cellules (haut gauche/droite, bas gauche/droite). Choisir une cellule y place la fenêtre courante ; tant qu'elle n'est ni déplacée ni redimensionnée, elle conserve la cellule. Les bords partagés se font glisser : la séparation des colonnes et, en quatre cellules, celle des lignes. Les cellules occupées ou partiellement occupées restent verrouillées ; deux fenêtres dans une colonne bloquent toute cette colonne. Pendant le glissement, seule une ligne d'aperçu bouge et les tailles s'appliquent au relâchement, pour ne pas remettre en page la conversation à chaque image ; quand la dernière fenêtre groupée part, les séparations reviennent au centre pour que le groupe suivant soit aligné.
- **Menu latéral** : la barre gauche propose « Ranger la conversation ici », la droite « Déplacer la conversation ici » ; l'entrée est masquée lorsque la conversation est déjà à cet endroit.
- **Langues de l'interface** : chinois, anglais, allemand, espagnol, français, japonais, portugais, russe.

## Utilisation

| Action | Comment | Résultat |
| --- | --- | --- |
| Ouvrir la fenêtre | icône de fenêtre dans l'en-tête de conversation | crée une fenêtre s'il n'y en a pas ; rappelle une fenêtre rangée ; bascule le masquage si la fenêtre est à l'écran |
| Déplacer | faire glisser la barre de titre | la fenêtre se déplace, toujours ramenée dans la zone visible |
| Redimensionner | faire glisser le coin inférieur droit | change la largeur et la hauteur |
| Grouper | bouton grille à quatre panneaux dans la barre de titre | ouvre le sélecteur deux colonnes / quatre cellules ; survol ouvre, clic épingle |
| Bord partagé | faire glisser la ligne entre cellules occupées | un côté rétrécit, le voisin s'agrandit |
| Ranger | « — » dans la barre de titre | masque la fenêtre ; la barre des tâches gauche garde sa ligne |
| Fermer | « ✕ » dans la barre de titre | ferme l'onglet ; la conversation revient dans la colonne centrale |
| Changer de place | maintenir la barre de titre ~1,2 s puis glisser | gauche : ranger ; centre : revenir ; droite : ancrer |
| Rétablir l'interface | Esc | uniquement lorsque l'interface est masquée |

## Installation

Nécessite DSH 0.2.2 ou ultérieur et Node 18 ou ultérieur.

Le bureau et la ligne de commande `dsh web` utilisent des profils différents :

| Usage | Commande d'installation |
| --- | --- |
| Bureau | `dsh plugin --profile desktop add dsh-conversation-float` |
| Ligne de commande `dsh web` | `dsh plugin --profile web add dsh-conversation-float` |

Vous pouvez aussi l'installer directement depuis npm :

```bash
npm install dsh-conversation-float
```

Après l'installation, vérifiez que `dsh-conversation-float` figure dans `dsh.profile.bundles` du profil (l'installation depuis la page des plugins du bureau le fait automatiquement), puis redémarrez DSH.

## Notes d'implémentation

- Le déplacement porte sur la colonne ancêtre qui contient la conversation, pas sur le nœud de conversation. Le même document et la même racine React gardent les événements et la saisie connectés.
- Le déplacement détache l'éditeur Lexical derrière le champ de saisie du `persistDraft` du shell, ce qui se traduit par « on peut taper mais pas envoyer ». Le plugin rappelle `setRootElement` après chaque changement de mise en page et ne restaure le draft writer que lorsque l'emplacement est vide.
- Les mises à jour sont déclenchées par la liste des sessions, un MutationObserver de la zone principale (limité à 200 ms) et des attentes conditionnelles image par image ; aucun sondage. Le seul minuteur fixe est le maintien de 1,2 s.
- Les rectangles des fenêtres ne vivent qu'en mémoire. Un instantané de la barre droite restauré depuis localStorage et contenant un onglet d'une exécution précédente est effacé au démarrage.
- Diagnostic : `window.__dshSessionWindow.diag()`. Les entrées de test qui déplacent la conversation ne sont exposées qu'avec `?dshFloatDebug=1` dans l'adresse.

## Compatibilité

- DSH 0.2.2 ou ultérieur, avant 1.0 ; Node 18 ou ultérieur.
- Aucune option de configuration.
- Repose sur quelques internes non publiés de DSH ; une adaptation peut être nécessaire après une mise à jour majeure de DSH.

## Licence

MIT © gosutry
