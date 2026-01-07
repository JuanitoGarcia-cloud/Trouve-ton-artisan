Plateforme Artisans Auvergne-Rhône-Alpes

Plateforme web officielle permettant aux particuliers de rechercher un artisan en région Auvergne-Rhône-Alpes, consulter sa fiche détaillée et le contacter via un formulaire sécurisé.

Ce projet comporte :

Une interface front-end en ReactJS (mobile-first)

Une API REST en Node.js / Express

Une base de données MySQL alimentée depuis fichiers .sql

Des maquettes UI/UX réalisées sous Figma

Un hébergement complet du site

🔗 1. Liens importants
Ressource	Lien
Maquettes Figma	https://www.figma.com/design/Ahscv6kaApDqfypCqqeLuW/Trouve-ton-artisan?node-id=0-1&p=f&t=zy1XYlgz54D8uCbg-0

Site en ligne	https://votre-site.fr

Repository GitHub	https://github.com/JuanitoGarcia-cloud/Trouve-ton-artisan

Script SQL (structure)	/backend/sql/schema.sql
Script SQL (données)	/backend/sql/data.sql
📁 2. Structure du projet
/
├── frontend/           → Interface ReactJS
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   └── App.jsx
│   └── package.json
│
├── backend/            → API REST Node.js/Express
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── sql/
│   │     ├── schema.sql
│   │     └── data.sql
│   └── server.js
│
└── README.md

⚙️ 3. Pré-requis

Avant de lancer le projet, installez :

Node.js 18+

npm 8+

MySQL 8+ ou MariaDB

Git

Un éditeur de code (VSCode conseillé)

🗄 4. Installation complète
📥 4.1. Cloner le projet
git clone https://github.com/JuanitoGarcia-cloud/Trouve-ton-artisan
cd votre-repo

🛠 5. Installation du Back-end
cd backend
npm install

⚙️ 5.1. Configuration

Créez un fichier .env :

PORT=5000
DB_HOST=localhost
DB_NAME=trouve_ton_artisan
DB_USER=garciajeanclaude
DB_PASS=jcg3773
DB_DIALECT=mysql

API_KEY=12345654321
EMAIL_HOST=smtp.exemple.com
EMAIL_PORT=587
EMAIL_USER=garciajeanclaude3773@gmail.com
EMAIL_PASS=3773jcg

🗄 5.2. Création de la base de données

Dans MySQL :

CREATE DATABASE trouve_ton_artisan CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;


Ensuite exécutez les scripts :

mysql -u root -p trouve_ton_artisan < backend/sql/schema.sql
mysql -u root -p trouve_ton_artisan < backend/sql/data.sql

🚀 5.3. Lancer l’API
npm start


L’API tourne sur :
👉 http://localhost:5000

💻 6. Installation du Front-end
cd frontend
npm install

⚙️ 6.1. Configuration

Créer .env dans /frontend :

VITE_API_URL=http://localhost:5000/api

🚀 6.2. Lancer le front
npm run dev


Le site tourne sur :
👉 http://localhost:5173

🔄 7. Build & Production
📦 7.1. Build front-end
npm run build


Le dossier /dist sera généré.

🚀 7.2. Lancer en production

Selon votre plateforme :

Sur un VPS / serveur dédié

Créez un reverse proxy Nginx

Servez /frontend/dist en statique

Démarrez l’API avec PM2 :

pm2 start server.js

🔌 8. Endpoints API disponibles

Quelques exemples :

Méthode	Endpoint	Description
GET	/api/categories	Liste des catégories
GET	/api/specialites/:id	Détails d’une spécialité
GET	/api/artisans	Liste artisans
GET	/api/artisans/recherche?nom=	Recherche par nom
GET	/api/artisans/:id	Fiche artisan
POST	/api/artisans/contact/:id	Envoi d’un message

Liste complète dans Bloc 4.

🔒 9. Sécurité intégrée

Headers sécurisés via Helmet

Limiteur de requêtes (anti-spam / anti-robots)

Validation des données (express-validator)

Protection XSS & injections SQL

CORS restrictif

API key pour accès contrôlé

SMTP sécurisé pour les emails

RGPD : aucun message stocké dans la base
