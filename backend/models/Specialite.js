const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Categorie = require('../Categorie');

const Specialite = sequelize.define('Specialite', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nom: { type: DataTypes.STRING, allowNull: false },
    id_categorie: { type: DataTypes.INTEGER, references: { model: Categorie, key: 'id' } }
}, { tableName: 'Specialite', timestamps: false });

Specialite.belongsTo(Categorie, { foreignKey: 'id_categorie' });
Categorie.hasMany(Specialite, { foreignKey: 'id_categorie' });

module.exports = Specialite;