# ACNH Companion App

Application Angular pour suivre les objets/meubles possédés dans *Animal Crossing: New Horizons*.

- **Frontend** : Angular (`http://localhost:4200`)
- **API** : Express + `db.json` (`http://localhost:3000`)

## Prérequis

- [Node.js](https://nodejs.org/) (LTS recommandé)
- npm (fourni avec Node)

## Installation

```bash
cd ACNH_App
npm install
```

## Lancer le projet en développement

**Une seule commande** (API + Angular en parallèle) :

```bash
npm run dev
```

Puis ouvrir [http://localhost:4200](http://localhost:4200).

### Ou deux terminaux séparés

| Terminal | Commande | Rôle |
|----------|----------|------|
| 1 | `npm run api` | Serveur Express + `db.json` |
| 2 | `npm start` | Application Angular |

## Scripts npm utiles

| Script | Description |
|--------|-------------|
| `npm run dev` | Lance l’API et le front ensemble |
| `npm run api` | API Express seule (port 3000) |
| `npm start` | Front Angular seul (port 4200) |
| `npm run build` | Build de production |

## API (résumé)

| Méthode | Route | Description |
|---------|--------|-------------|
| GET | `/api/items` | Liste des objets |
| PATCH | `/api/items/:id` | Met à jour `owned` (`{ "owned": true }`) |
| POST | `/api/auth/register` | Inscription + session |
| POST | `/api/auth/login` | Connexion + session (cookie) |
| GET | `/api/auth/me` | Utilisateur connecté |
| POST | `/api/auth/logout` | Déconnexion |

La base est le fichier **`db.json`** à la racine de `ACNH_App/`.

## Compte de test

Si présent dans `db.json` :

- Email : `josikipik@gmail.com`
- Mot de passe : `fake-password`

## Structure

```
ACNH_App/
├── db.json          # Données (users + items)
├── server/
│   └── index.js     # API Express
└── src/             # Application Angular
```

## Notes

- Les mots de passe sont stockés en clair dans `db.json` : **uniquement pour le développement local**.
- Après modification du code serveur, redémarrer `npm run api` (ou `npm run dev`).

## Ressources Angular

Documentation CLI : [angular.dev/tools/cli](https://angular.dev/tools/cli)
