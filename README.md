# C'est prévu

Un site qui prend un rêve (un voyage, une voiture, partir vivre ailleurs) et répond : est-ce possible, quand, combien il manque, et quoi faire maintenant.

La version suivie est « La descente, version 2 » (nom de code `chemin`).

## Ce qu'il y a dedans

- `sources-v5/` : le site. `app.js` (tout le fonctionnement), `style.css`, `tete.html`, `corps.html`, `build.mjs` (assemble le tout en une seule page).
- `essais/` : les contrôles automatiques (affichage, parcours, calculs), avec des projets inventés.
- `serve.mjs` : ouvre le site sur l'ordinateur.

## L'ouvrir sur l'ordinateur

Il faut Node.js, rien d'autre à installer.

    node sources-v5/build.mjs
    cp essais/* site/
    node serve.mjs site 4195

Puis ouvrir http://localhost:4195/test-chemin.html : c'est le site avec un faux assistant.

## Ce qui dépend encore de claude.ai

L'assistant, la sauvegarde des projets, Gmail et Google Agenda passent par claude.ai. Ouverte ailleurs, la page s'affiche mais ces parties ne marchent pas.

## Ce qui n'est pas ici

Les vrais projets, les liens privés et les sauvegardes restent sur l'ordinateur (voir `.gitignore`).
