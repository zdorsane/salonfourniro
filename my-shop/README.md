

## Fonctionnalités

- Page d’accueil
- Liste des produits et détails
- Ajout au panier et gestion du panier
- Comparaison de produits
- Blog
- Page de contact
- Navigation avec Header et Footer

## Structure du projet

```
my-shop/
├── public/           # Fichiers statiques
├── src/
│   ├── assets/       # Images et médias
│   ├── components/   # Composants réutilisables (Header, Footer, ProductCard)
│   ├── context/      # Contexte global (AppContext)
│   ├── hooks/        # Hooks personnalisés (useCart)
│   ├── pages/        # Pages principales (Home, Shop, Cart, etc.)
│   ├── App.jsx       # Composant principal
│   └── main.jsx      # Point d’entrée de l’application
├── package.json      # Dépendances et scripts
├── vite.config.js    # Configuration Vite
└── README.md         # Documentation
```

## Installation

1. Clone le dépôt :
	```bash
	git clone <url-du-repo>
	cd my-shop
	```

2. Installe les dépendances :
	```bash
	npm install
	```

3. Lance le serveur de développement :
	```bash
	npm run dev
	```

4. Ouvre l’application sur [http://localhost:5173](http://localhost:5173)

## Scripts utiles

- `npm run dev` : Démarre le serveur de développement
- `npm run build` : Génère la version de production
- `npm run preview` : Prévisualise la build

## Dépendances principales

- React
- Vite

## Personnalisation

Les styles sont dans le dossier `src/pages` et `src/components`. Les images et médias sont dans `src/assets`.

## Licence

Ce projet est open-source. Tu peux le modifier et l’utiliser librement.
