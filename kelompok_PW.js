const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { sequelize } = require('./Models');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API Peminjaman Buku berjalan!' });
});

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true })
  .then(() => {
    console.log('Database dan tabel berhasil disinkronkan.');
    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Gagal sinkronisasi database:', err.message);
  });