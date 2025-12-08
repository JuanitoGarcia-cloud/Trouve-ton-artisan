const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Specialite = require('../Specialite');

const Artisan = sequelize.define('Artisan', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nom: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    adresse: { type: DataTypes.STRING },
    ville: { type: DataTypes.STRING },
    code_postal: { type: DataTypes.STRING },
    note: { type: DataTypes.FLOAT },
    site_web: { type: DataTypes.STRING },
    photo: { type: DataTypes.STRING },
    id_specialite: { type: DataTypes.INTEGER, references: { model: Specialite, key: 'id' } }
}, { tableName: 'Artisan', timestamps: false });

Artisan.belongsTo(Specialite, { foreignKey: 'id_specialite' });
Specialite.hasMany(Artisan, { foreignKey: 'id_specialite' });

module.exports = Artisan;
