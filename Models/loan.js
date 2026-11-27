const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Loan = sequelize.define('Loan', {
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  book_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  tanggal_pinjam: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  tanggal_jatuh_tempo: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  tanggal_kembali: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  denda: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  status: {
    type: DataTypes.ENUM('dipinjam', 'dikembalikan'),
    defaultValue: 'dipinjam'
  }
}, {
  tableName: 'loans'
});

module.exports = Loan;