const express = require('express');
const router = express.Router();

// Tampilkan Halaman Admin
router.get('/', async (req, res) => {
    const { Doctor } = req.app.get('models');
    const doctors = await Doctor.findAll();
    res.render('admin', { doctors });
});

// Tambah Dokter dari Web
router.post('/add-doctor', async (req, res) => {
    try {
        const { Doctor } = req.app.get('models');
        await Doctor.create(req.body);
        res.redirect('/admin');
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// Tambah Jadwal dari Web
router.post('/add-schedule', async (req, res) => {
    try {
        const { Schedule } = req.app.get('models');
        await Schedule.create({
            DoctorId: req.body.doctorId,
            date: req.body.date,
            start_time: req.body.start_time,
            end_time: req.body.end_time,
            status: req.body.status
        });
        res.redirect('/admin');
    } catch (err) {
        res.status(500).send(err.message);
    }
});

module.exports = router;