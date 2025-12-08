const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const limiter = require('./middlewares/rateLimiter');
const auth = require('./middlewares/auth');
const sequelize = require('./config/db');
require('dotenv').config();

const categorieRoutes = require('./routes/categorieRoutes');
const specialiteRoutes = require('./routes/specialiteRoutes');
const artisanRoutes = require('./routes/artisanRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(limiter);
app.use(auth); // contrôle API Key

// Routes
app.use('/api/categories', categorieRoutes);
app.use('/api/specialites', specialiteRoutes);
app.use('/api/artisans', artisanRoutes);

// Test DB & serveur
sequelize.authenticate()
    .then(() => console.log('Connexion à la base MySQL réussie'))
    .catch(err => console.error('Erreur de connexion DB :', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur en écoute sur http://localhost:${PORT}`));
