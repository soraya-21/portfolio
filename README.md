# Portfolio | Soraya Codo
## Software Engineer | AI & Data Solutions
Bienvenue sur le dépôt de mon portfolio personnel. Ce site est conçu pour présenter mes projets, mes compétences techniques et quelques uns de mes hobbies appliquée à l'intelligence artificielle et à la donnée.

## Tech Stack
Html/Css/Js

## Features
- Traduction dans 6 langues
- Responsive Design : Expérience fluide sur mobile, tablette et desktop.
- Dark/Light Mode : Pour le confort visuel des développeurs (et des autres).

## Lancer le projet en local
Le site est statique : il n'y a rien à installer ni à compiler. Le fichier principal est `index.html`.

Il faut cependant le servir avec un petit serveur web. Ouvrir `index.html` directement (double-clic, `file://`) ne suffit pas : les traductions (`lang/*.json`) sont chargées avec `fetch`, que le navigateur bloque hors d'un serveur.

### Avec Python (3.x)
Depuis la racine du projet :

```bash
python3 -m http.server 8000
```

Sous Windows, la commande est souvent `python` ou `py` au lieu de `python3`.

### Avec Node.js
Depuis la racine du projet :

```bash
npx serve -l 8000
```

### Ouvrir le site
- Accueil : http://localhost:8000
- Side Quests : http://localhost:8000/side-quests.html

Pour arrêter le serveur : `Ctrl + C` dans le terminal.

Après une modification du CSS ou du JS, rechargez la page avec `Ctrl + F5` (ou `Cmd + Shift + R` sur Mac) pour vider le cache.

## Lien du site
Le site a été déployé au lien suivant : [https://sorayaportfolio.netlify.app/]
