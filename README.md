# Les Gardiens de l'Oasis

Les Gardiens de l'Oasis est un petit jeu que j'ai réalisé avec p5.js autour des **Steering Behaviors**.

On contrôle un drone qui doit récupérer une graine, récolter des cristaux, protéger les créatures alliées et atteindre le portail avant d'être capturé par les prédateurs rouges.

## Jouer

Ouvrir `index.html` dans un navigateur, ou lancer un serveur local dans ce dossier :

```bash
python -m http.server 8000
```

Puis ouvrir [http://localhost:8000](http://localhost:8000).

## Contrôles

- `WASD` ou `ZQSD` : déplacer le Gardien
- Souris : diriger le drone
- `ESPACE` : impulsion
- `P` : pause
- `D` : mode debug
- `R` : recommencer

Le jeu contient 8 niveaux avec une difficulté progressive. Les prédateurs utilisent la poursuite prédictive et les créatures alliées utilisent des comportements de groupe comme la séparation, l'alignement et la cohésion.

Projet réalisé avec p5.js, sans dépendance supplémentaire.
