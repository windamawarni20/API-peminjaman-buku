const sequelize = require('../config/database');
const User = require('./user');
const Book = require('./book');
const Loan = require('./loan');

User.hasMany(Loan, { foreignKey: 'user_id' });
Loan.belongsTo(User, { foreignKey: 'user_id' });

Book.hasMany(Loan, { foreignKey: 'book_id' });
Loan.belongsTo(Book, { foreignKey: 'book_id' });

module.exports = { sequelize, User, Book, Loan };