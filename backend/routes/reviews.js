const express = require('express');
const router = express.Router();
const db = require('../database');

// GET /api/v1/courses/:id/reviews
router.get('/courses/:id/reviews', (req, res) => {
    const { id } = req.params;
    const sql = `
    SELECT r.*, u.nickname, u.profile_image_url 
    FROM reviews r 
    JOIN users u ON r.user_id = u.id 
    WHERE r.course_id = ? 
    ORDER BY r.created_at DESC
  `;
    db.all(sql, [id], (err, rows) => {
        if (err) {
            return res.status(500).json({ success: false, message: err.message });
        }
        res.json({ success: true, data: rows });
    });
});

// POST /api/v1/reviews
router.post('/reviews', (req, res) => {
    const { user_id, course_id, rating, content } = req.body;

    if (!user_id || !course_id || !rating) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const sql = `INSERT INTO reviews (user_id, course_id, rating, content) VALUES (?, ?, ?, ?)`;
    db.run(sql, [user_id, course_id, rating, content], function (err) {
        if (err) {
            return res.status(500).json({ success: false, message: err.message });
        }
        res.json({ success: true, data: { id: this.lastID, ...req.body } });
    });
});

module.exports = router;
