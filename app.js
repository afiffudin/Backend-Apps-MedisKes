const express = require('express');
const { Sequelize, DataTypes, Op } = require('sequelize');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// --- KONFIGURASI VIEW ENGINE (EJS) ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json()); // Untuk API (JSON)
app.use(express.urlencoded({ extended: true })); // Penting: Untuk menangkap data dari Form Web
app.use(express.static(path.join(__dirname, 'public')));

// --- 1. KONEKSI DATABASE ---
const sequelize = new Sequelize(
  process.env.DB_NAME, 
  process.env.DB_USER, 
  process.env.DB_PASSWORD, 
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false
  }
);

// --- 2. DEFINISI MODEL ---
const Doctor = sequelize.define('Doctor', {
  name: { type: DataTypes.STRING, allowNull: false },
  specialization: { type: DataTypes.STRING },
  accent_color: { type: DataTypes.STRING, defaultValue: '#00FFFF' }
});

const Schedule = sequelize.define('Schedule', {
  date: { type: DataTypes.DATEONLY, allowNull: false },
  start_time: { type: DataTypes.STRING },
  end_time: { type: DataTypes.STRING },
  status: { type: DataTypes.STRING, defaultValue: 'Praktek' }
});

// Relasi
Doctor.hasMany(Schedule);
Schedule.belongsTo(Doctor);

// --- 3. EXPORT MODELS (Agar bisa dipakai di adminRoutes.js) ---
// Kita tempelkan ke objek 'app' agar mudah diakses di routes
app.set('models', { Doctor, Schedule });

// --- 4. API ENDPOINTS (Untuk Flutter) ---

app.get('/api/schedules', async (req, res) => {
  try {
    const { date } = req.query;
    const schedules = await Schedule.findAll({
      where: { date: date },
      include: [{
        model: Doctor,
        attributes: ['name', 'specialization', 'accent_color']
      }]
    });
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- 5. ROUTES UNTUK WEB ADMIN ---
const adminRoutes = require('./routes/adminRoutes');
app.use('/admin', adminRoutes);

// --- 6. JALANKAN SERVER ---
const PORT = process.env.PORT || 3000;
sequelize.sync({ alter: true }).then(() => {
  console.log('PostgreSQL Connected & Synced');
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Panel Admin: http://localhost:${PORT}/admin`);
  });
});