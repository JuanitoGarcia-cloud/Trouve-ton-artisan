const Artisan = require('../models/artisan');
const Specialite = require('../models/specialite');

exports.getAllArtisans = async (req, res) => {
    try {
        const artisans = await Artisan.findAll({ include: Specialite });
        res.json(artisans);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getArtisanById = async (req, res) => {
    try {
        const artisan = await Artisan.findByPk(req.params.id, { include: Specialite });
        res.json(artisan);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.searchArtisans = async (req, res) => {
    try {
        const { nom } = req.query;
        const artisans = await Artisan.findAll({
            where: { nom: { [require('sequelize').Op.like]: `%${nom}%` } },
            include: Specialite
        });
        res.json(artisans);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
