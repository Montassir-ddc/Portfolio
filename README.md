# Portfolio – Montassir Didouche

Portfolio BTS SIO option SLAM, publié sur GitHub Pages :
https://montassir-ddc.github.io/Portfolio/

## Organisation des fichiers

| Fichier / dossier | Rôle |
|---|---|
| `index.html` | Le contenu de toutes les pages (accueil, projets, compétences, parcours, veille, épreuve E5, coordonnées, mentions légales) |
| `style.css` | La mise en forme (couleurs, cartes, menu, version mobile) |
| `script.js` | Le menu, le changement de page et les filtres des projets |
| `` | Toutes les images du site (photo, illustrations) |
| `` | Le CV à télécharger |
| `` | Le tableau de synthèse de l’épreuve E5 en PDF |
| `sitemap.xml` et `robots.txt` | Aident Google à trouver et indexer le site |

## Comment ça marche

- Chaque page est une `<section class="page">` avec un `id` (ex. `id="projets"`).
- Les liens du menu pointent vers `#projets`, `#veille`… Le script affiche la section qui a cet id et cache les autres.
- Chaque page a donc sa propre adresse, par exemple https://montassir-ddc.github.io/Portfolio/#projets

## Modifier le contenu

- **Ajouter un projet :** dans `index.html`, copier un bloc `<article class="carte projet" ...> ... </article>` et changer le texte. Mettre `data-type="formation"` ou `data-type="stage"` pour le filtre.
- **Ajouter une actualité de veille :** copier une ligne `<tr> ... </tr>` en haut du tableau de veille.
- **Changer la couleur principale :** modifier `--vert` au début de `style.css`.

## Publier

1. Dans le dépôt GitHub `Portfolio`, supprimer les anciens fichiers (ancien `index.html` et images à la racine).
2. Déposer tout le contenu de ce dossier à la racine du dépôt (Add file → Upload files).
3. Valider (Commit). GitHub Pages met le site à jour en une à deux minutes.

## Mode clair / mode sombre

Le bouton lune/soleil en haut à droite change de thème. Les couleurs des deux thèmes sont définies au début de `style.css` (`:root` pour le sombre, `[data-theme="clair"]` pour le clair).

## Suivi des visites (page admin)

- La page `admin.html` (adresse : `.../Portfolio/admin.html`, non liée dans le menu) affiche le nombre de pages vues, de visiteurs, de téléchargements du CV et du tableau E5, et le détail par page.
- Les visites sont comptées avec **GoatCounter** (gratuit, sans cookie). Pour l'activer : créer un compte sur goatcounter.com, écrire le code choisi dans `suivi-config.js`, puis cocher « Allow adding visitor counts on your website » dans Settings > Site de GoatCounter.
- Sur `admin.html`, le bouton « Ne plus compter mes visites » évite de fausser les chiffres avec tes propres passages.


## Organisation des fichiers

Tous les fichiers sont à la racine du dépôt (aucun sous-dossier) pour simplifier l'envoi sur GitHub : `style.css`, `script.js`, `suivi.js`, `suivi-config.js`, les images, le CV et le tableau E5 se trouvent à côté de `index.html`.
