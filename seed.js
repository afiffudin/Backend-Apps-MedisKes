const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  { host: process.env.DB_HOST, dialect: 'postgres', logging: false }
);

// Definisi Model (Sama dengan app.js)
const Doctor = sequelize.define('Doctor', {
  name: DataTypes.STRING,
  specialization: DataTypes.STRING,
  accent_color: DataTypes.STRING
});

const Schedule = sequelize.define('Schedule', {
  date: DataTypes.DATEONLY,
  start_time: DataTypes.STRING,
  end_time: DataTypes.STRING,
  status: DataTypes.STRING
});

Doctor.hasMany(Schedule);
Schedule.belongsTo(Doctor);

const seedDatabase = async () => {
  try {
    await sequelize.sync({ force: true }); // Menghapus & membuat ulang tabel
    console.log("Database Synced...");

    // 1. Tambah Data Dokter
    const doctors = await Doctor.bulkCreate([
      { name: "dr. Siska Sp.A", specialization: "Spesialis Anak", accent_color: "#FF4081" },
      { name: "dr. Afif Sp.K", specialization: "Spesialis Kulit", accent_color: "#FFAB40" },
      { name: "dr. Iqsan Sp.PD", specialization: "Penyakit Dalam", accent_color: "#69F0AE" },
      { name: "dr. Andre Sp.A", specialization: "Spesialis Anak", accent_color: "#448AFF" },
      { name: "dr. Ryan Sp.A", specialization: "Spesialis Anak", accent_color: "#18FFFF" },
      { name: "dr. Rizki", specialization: "Dokter Umum", accent_color: "#FFFFFF" },
      { name: "dr. Very", specialization: "Dokter Umum", accent_color: "#FFFFFF" },
      { name: "dr. Rizal", specialization: "Dokter Umum", accent_color: "#FFFFFF" },
    ]);

    // 2. Tambah Jadwal (Mapping ID Dokter)
    await Schedule.bulkCreate([
      // Tanggal 17
      { DoctorId: 1, date: '2026-01-17', start_time: '08:00', end_time: '12:00', status: 'Praktek' },
      { DoctorId: 2, date: '2026-01-17', start_time: '10:00', end_time: '14:00', status: 'Praktek' },
      { DoctorId: 3, date: '2026-01-17', start_time: '13:00', end_time: '17:00', status: 'Praktek' },
      // Tanggal 18
      { DoctorId: 4, date: '2026-01-18', start_time: '08:00', end_time: '13:00', status: 'Praktek' },
      { DoctorId: 5, date: '2026-01-18', start_time: '14:00', end_time: '18:00', status: 'Praktek' },
      // Tanggal 19
      { DoctorId: 6, date: '2026-01-19', start_time: '07:00', end_time: '14:00', status: 'Shift Pagi' },
      { DoctorId: 7, date: '2026-01-19', start_time: '14:00', end_time: '21:00', status: 'Shift Sore' },
      { DoctorId: 8, date: '2026-01-19', start_time: '21:00', end_time: '07:00', status: 'Shift Malam' },
    ]);

    console.log("Seeding Success! Data simulasi telah siap.");
    process.exit();
  } catch (error) {
    console.error("Seeding Error:", error);
    process.exit(1);
  }
};

seedDatabase();