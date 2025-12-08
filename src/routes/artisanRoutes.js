const express = require('express');
const router = express.Router();
const artisanController = require('../controllers/artisanController');
const contactController = require('../controllers/contactController');

router.get('/', artisanController.getAllArtisans);
router.get('/recherche', artisanController.searchArtisans);
router.get('/:id', artisanController.getArtisanById);
router.post('/contact/:email', contactController.sendContactEmail);

module.exports = router;
