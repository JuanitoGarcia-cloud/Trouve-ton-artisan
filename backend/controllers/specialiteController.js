const Specialite = require('../models/specialite');
const Categorie = require('../models/categorie');

exports.getSpecialiteById = async (req, res) => {
    try {
        const specialite = await Specialite.findByPk(req.params.id, { include: Categorie });
        res.json(specialite);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
