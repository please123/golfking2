const express = require('express');
const router = express.Router();
const db = require('../database');

// GET /api/v1/courses
router.get('/', (req, res) => {
    const sql = `SELECT * FROM courses`;
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ success: false, message: err.message });
        }
        res.json({ success: true, data: rows });
    });
});

// GET /api/v1/courses/:id
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const sql = `SELECT * FROM courses WHERE id = ?`;
    db.get(sql, [id], (err, row) => {
        if (err) {
            return res.status(500).json({ success: false, message: err.message });
        }
        if (!row) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }
        res.json({ success: true, data: row });
    });
});

// POST /api/v1/courses (For Admin/Seeding)
router.post('/', (req, res) => {
    const { region, company_name, owner, address, total_area, number_of_holes, type, image_url } = req.body;
    const sql = `INSERT INTO courses (region, company_name, owner, address, total_area, number_of_holes, type, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    db.run(sql, [region, company_name, owner, address, total_area, number_of_holes, type, image_url], function (err) {
        if (err) {
            return res.status(500).json({ success: false, message: err.message });
        }
        res.json({ success: true, data: { id: this.lastID, ...req.body } });
    });
});

module.exports = router;
