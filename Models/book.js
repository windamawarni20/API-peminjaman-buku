const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Book = sequelize.define('Book', {
  judul: {
    type: DataTypes.STRING,
    allowNull: false
  },
  penulis: {
    type: DataTypes.STRING,
    allowNull: false
  },
  tahun_terbit: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  stok: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  }
}, {
  tableName: 'books'
});

module.exports = Book;